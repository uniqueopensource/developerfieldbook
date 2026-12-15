import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { destinations } from './check-duplicate-links.mjs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
const markdown = path => /\.(?:md|markdown)$/i.test(path);
const sha = value => /^[a-f0-9]{40}$/i.test(value ?? '');

export function compareGuides(baseFiles, changes) {
  const byUrl = new Map();
  for (const [path, contents] of baseFiles) {
    for (const [url, lines] of destinations(contents)) {
      const locations = byUrl.get(url) ?? [];
      for (const line of lines) locations.push({ path, line });
      byUrl.set(url, locations);
    }
  }
  return changes.flatMap(({ path, oldPath, before, after }) => {
    const prior = destinations(before);
    return [...destinations(after)].flatMap(([url, lines]) => {
      if (lines.length <= (prior.get(url)?.length ?? 0)) return [];
      const existing = (byUrl.get(url) ?? []).filter(item => item.path !== path && item.path !== oldPath);
      return existing.length ? [{ path, url, existing }] : [];
    });
  });
}

export function review(base, head, readGit = git) {
  if (!sha(base) || !sha(head)) throw new Error('Expected full base and head commit SHAs.');
  const ancestor = readGit('merge-base', base, head).trim();
  if (!sha(ancestor)) throw new Error('Unable to locate the pull request merge base.');
  const entries = readGit('diff', '--name-status', '-z', '--find-renames', '--diff-filter=AMR', ancestor, head, '--').split('\0');
  const changes = [];
  for (let i = 0; i < entries.length - 1;) {
    const status = entries[i++];
    const oldPath = entries[i++];
    const path = status.startsWith('R') ? entries[i++] : oldPath;
    if (!markdown(path)) continue;
    const before = status === 'A' ? '' : readGit('show', ancestor + ':' + oldPath);
    const after = readGit('show', head + ':' + path);
    changes.push({ path, oldPath, before, after });
  }
  if (!changes.length) return [];
  // Search the current target commit, which may contain changes newer than the fork point.
  const baseFiles = readGit('ls-tree', '-r', '-z', '--name-only', base, '--').split('\0')
    .filter(markdown).map(path => [path, readGit('show', base + ':' + path)]);
  return compareGuides(baseFiles, changes);
}

// Treat contributor-controlled file names and URLs as text, not rendered Markdown.
function code(value) {
  return '<code>' + JSON.stringify(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;') + '</code>';
}
function report(findings) {
  const lines = ['## Links already listed in other Toolkit files', '', 'Informational only: reuse a source when it helps readers. Matches use external inline Markdown links and angle autolinks.', ''];
  if (!findings.length) lines.push('No new links matched another Markdown file on the target branch.');
  for (const { path, url, existing } of findings.slice(0, 50)) {
    lines.push('- ' + code(path) + ' adds ' + code(url) + '. Already in: ' + existing.slice(0, 15).map(item => code(item.path + ':' + item.line)).join(', ') + (existing.length > 15 ? ' (more matches omitted)' : ''));
  }
  if (findings.length > 50) lines.push('', 'Additional matches omitted: ' + (findings.length - 50));
  const summary = lines.join('\n') + '\n';
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
}

function selfTest() {
  const link = '[Source](https://example.org/docs)';
  const same = '[Different label](https://example.org/docs?utm_source=pr)';
  const different = '[Different section](https://example.org/docs#setup)';
  const baseFiles = [['README.md', 'Heading\n' + link], ['docs/old.md', link], ['docs/new.md', link]];
  assert.deepEqual(compareGuides(baseFiles, [{ path: 'docs/new.md', oldPath: 'docs/old.md', before: '', after: same }]), [
    { path: 'docs/new.md', url: 'https://example.org/docs', existing: [{ path: 'README.md', line: 2 }] },
  ]);
  assert.deepEqual(compareGuides(baseFiles, [{ path: 'docs/new.md', before: link, after: same + '\n' + different }]), []);
  assert.deepEqual(compareGuides([], [{ path: 'docs/new.md', before: '', after: link }]), []);
  assert.deepEqual(compareGuides(baseFiles, [{ path: 'docs/replacement.md', oldPath: 'docs/old.md', before: link, after: same }]), []);
  const base = 'a'.repeat(40), head = 'b'.repeat(40), ancestor = 'c'.repeat(40);
  const mock = (op, ...args) => {
    if (op === 'merge-base') return ancestor + '\n';
    if (op === 'diff') { assert.deepEqual(args.slice(-3), [ancestor, head, '--']); return 'A\0docs/new.md\0'; }
    if (op === 'ls-tree') { assert.equal(args[3], base); return 'README.md\0assets/banner.svg\0'; }
    if (op === 'show' && args[0] === head + ':docs/new.md') return same;
    if (op === 'show' && args[0] === base + ':README.md') return 'Heading\n' + link;
    throw new Error('Unexpected git call');
  };
  assert.deepEqual(review(base, head, mock), [{ path: 'docs/new.md', url: 'https://example.org/docs', existing: [{ path: 'README.md', line: 2 }] }]);
  console.log('Cross-guide duplicate report: five test cases passed.');
}

if (import.meta.main) {
  if (process.argv[2] === '--self-test') selfTest();
  else report(review(process.argv[2], process.argv[3]));
}
