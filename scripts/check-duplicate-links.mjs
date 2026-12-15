import { execFileSync } from 'node:child_process';

// Scoped to inline Markdown links and angle autolinks. Images, fenced examples,
// inline code, bare URLs, references, and HTML are not checked.
const inlineLink = /(?<!\\)(!)?\[(?:\\.|[^\[\]\\])*\]\([ \t]*(?:<(https?:\/\/[^<>\s]+)>|(https?:\/\/(?:\\.|[^\s()<>\\]|\([^\s()<>]*\))+))(?:[ \t]+(?:"[^"\r\n]*"|'[^'\r\n]*'|\([^()\r\n]*\)))?[ \t]*\)|<(https?:\/\/[^<>\s]+)>/gi;
const inlineCode = /(?<!`)(`+)(?!`).*?(?<!`)\1(?!`)/g;
const tracking = /^(?:utm_.*|gclid|dclid|fbclid|msclkid)$/i;

function normalizedUrl(raw) {
  try {
    const url = new URL(raw.replace(/\\([()])/g, '$1').replace(/&amp;/gi, '&'));
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return;
    const params = new URLSearchParams(url.search);
    for (const name of new Set(params.keys())) {
      if (tracking.test(name)) params.delete(name);
    }
    url.search = params.toString();
    return url.href;
  } catch {
    // Malformed URLs belong to a separate syntax check.
  }}

export function destinations(markdown) {
  const links = new Map();
  let fence;
  for (const [i, source] of markdown.split(/\r?\n/).entries()) {
    const line = source.replace(/^(?: {0,3}>[ \t]?)+/, '');
    if (fence) {
      const close = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(line);
      if (close && close[1][0] === fence[0] && close[1].length >= fence.length) fence = undefined;
      continue;
    }
    const open = /^ {0,3}(?:(?:[-*+]|\d+[.)])[ \t]+)?(`{3,}|~{3,})(.*)$/.exec(line);
    if (open && (open[1][0] === '~' || !open[2].includes('`'))) {
      fence = open[1];
      continue;
    }
    const prose = line.replace(inlineCode, (code) => ' '.repeat(code.length));
    for (const [, image, angle, plain, autolink] of prose.matchAll(inlineLink)) {
      if (image) continue;
      const link = normalizedUrl(angle ?? plain ?? autolink);
      if (!link) continue;
      const lines = links.get(link) ?? [];
      lines.push(i + 1);
      links.set(link, lines);
    }
  }
  return links;
}

export function increasedDuplicates(before, after) {
  const baseline = destinations(before);
  return [...destinations(after)].flatMap(([url, lines]) => {
    const oldCount = baseline.get(url)?.length ?? 0;
    return lines.length > Math.max(1, oldCount) ? [{ url, lines, oldCount }] : [];
  });
}

const git = (...args) => execFileSync('git', args, {
  encoding: 'utf8',
  maxBuffer: 16 * 1024 * 1024,
});

export function checkChanges(base, head, readGit = git) {
  if (![base, head].every((sha) => /^[a-f0-9]{40}$/i.test(sha ?? ''))) {
    throw new Error('Usage: node scripts/check-duplicate-links.mjs BASE_SHA HEAD_SHA');
  }
  const mergeBase = readGit('merge-base', base, head).trim();
  const entries = readGit(
    'diff', '--name-status', '-z', '--find-renames', '--diff-filter=AMR', mergeBase, head, '--',
  ).split('\0');
  const findings = [];
  for (let i = 0; i < entries.length - 1;) {
    const status = entries[i++];
    const oldPath = entries[i++];
    const path = status.startsWith('R') ? entries[i++] : oldPath;
    if (!/\.(?:md|markdown)$/i.test(path)) continue;
    const before = status === 'A' ? '' : readGit('show', mergeBase + ':' + oldPath);
    const after = readGit('show', head + ':' + path);
    for (const finding of increasedDuplicates(before, after)) findings.push({ path, ...finding });
  }
  return findings;
}

if (import.meta.main) {
  try {
    const findings = checkChanges(process.argv[2], process.argv[3]);
    for (const { path, url, oldCount, lines } of findings) {
      console.error(JSON.stringify(path) + ':' + lines.join(',') + ' ' + JSON.stringify(url)
        + ' occurs ' + lines.length + ' times (was ' + oldCount + ')');
    }
    if (findings.length) process.exitCode = 1;
    else console.log('No newly increased duplicate external links.');
  } catch (error) {
    console.error('Duplicate-link check could not run: ' + JSON.stringify(String(error)));
    process.exitCode = 2;
  }
}
