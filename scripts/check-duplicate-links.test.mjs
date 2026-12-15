import assert from 'node:assert/strict';
import test from 'node:test';
import { checkChanges, increasedDuplicates } from './check-duplicate-links.mjs';

const a = '[A](https://example.com/docs)';
const b = '[B](https://example.org/tools)';

test('reports a new duplicate with its line numbers', () => {
  assert.deepEqual(increasedDuplicates(a, 'heading\n' + a + '\n\n' + a), [
    { url: 'https://example.com/docs', lines: [2, 4], oldCount: 1 },
  ]);
  assert.equal(increasedDuplicates('', a).length, 0);
});

test('ignores tracking but keeps meaningful query values and anchors', () => {
  const distinct = [
    '[First](https://EXAMPLE.com:443/docs?mode=fast&utm_source=old#intro)',
    '[Second](https://example.com/docs?mode=full#intro)',
    '[Third](https://example.com/docs?mode=fast#install)',
  ].join('\n');
  assert.deepEqual(increasedDuplicates('', distinct), []);
  assert.deepEqual(increasedDuplicates(distinct, distinct +
    '\n<https://example.com/docs?mode=fast&FBCLID=123#intro>'), [
    { url: 'https://example.com/docs?mode=fast#intro', lines: [1, 4], oldCount: 1 },
  ]);
});

test('allows legacy repeats until their count increases', () => {
  const before = a + '\n' + a + '\n' + b;
  assert.deepEqual(increasedDuplicates(before, b + '\n' + a + '\n' + a), []);
  assert.equal(increasedDuplicates(before, before + '\n' + a)[0].oldCount, 2);
  assert.deepEqual(increasedDuplicates(before, a + '\n' + b), []);
});

test('skips fences, inline code, images, and relative links', () => {
  const markdown = [
    a, '````md', a, '```', a, '````', '> ~~~sh', '> ' + a,
    '> ~~~', '`' + a + '`', '!' + a, '[Local](../README.md#tools)', '!' + a,
  ].join('\n');
  assert.deepEqual(increasedDuplicates('', markdown), []);
});

test('handles table cells, titles, and parentheses in URLs', () => {
  const url = 'https://example.com/Topic_(software)';
  const markdown = '| [Tool](' + url + ' "Guide") | [Docs](<' + url + '>) |';
  assert.deepEqual(increasedDuplicates('', markdown), [{ url, lines: [1, 1], oldCount: 0 }]);
});

test('checks each added or renamed guide independently against the merge base', () => {
  const base = 'a'.repeat(40);
  const head = 'b'.repeat(40);
  const fork = 'c'.repeat(40);
  const renamed = 'renamed guide.md';
  const files = new Map([
    [fork + ':old guide.md', a + '\n' + a],
    [head + ':' + renamed, a + '\n' + a],
    [head + ':new.md', a],
    [head + ':another.md', a + '\n' + a],
  ]);
  const readGit = (command, ...args) => {
    if (command === 'merge-base') {
      assert.deepEqual(args, [base, head]);
      return fork + '\n';
    }
    if (command === 'diff') {
      assert.deepEqual(args.slice(-3), [fork, head, '--']);
      return ['R100', 'old guide.md', renamed, 'A', 'new.md', 'A', 'another.md', 'A', 'skip.js', ''].join('\0');
    }
    assert.equal(command, 'show');
    assert.equal(files.has(args[0]), true);
    return files.get(args[0]);
  };
  assert.deepEqual(checkChanges(base, head, readGit), [
    { path: 'another.md', url: 'https://example.com/docs', lines: [1, 2], oldCount: 0 },
  ]);
  assert.throws(() => checkChanges('-flag', head, readGit), /Usage/);
});
