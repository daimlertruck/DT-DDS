import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

import { shellWord } from './shell.mts';

test('a path of safe characters is printed as it is', () => {
  assert.equal(
    shellWord(
      '/Users/me/dt-dds/.local/agent-harness/runs/257/issue-comment.md'
    ),
    '/Users/me/dt-dds/.local/agent-harness/runs/257/issue-comment.md'
  );
});

test('a path with a space or a quote is single-quoted', () => {
  assert.equal(shellWord('/Users/me/my repo'), "'/Users/me/my repo'");
  assert.equal(shellWord("/Users/me/it's"), "'/Users/me/it'\\''s'");
});

test('a shell reads every word back as it was', () => {
  const words = ['/a/b', '/my repo', "it's", '$HOME', 'a"b', '*', ''];

  const printed = words.map((word) =>
    spawnSync('sh', ['-c', `printf '%s' ${shellWord(word)}`], {
      encoding: 'utf8',
    })
  );

  assert.deepEqual(
    printed.map(({ stdout }) => stdout),
    words
  );
});
