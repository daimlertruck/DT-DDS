import assert from 'node:assert/strict';
import { existsSync, realpathSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import {
  fakeClaude,
  linkedCheckout,
  run,
  setup,
  work,
  type FakeClaude,
} from './run-support.mts';

const literally = (text: string): string =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// `gh` answers the close-out's query: issue 257 is closed by PR #300, merged.
const mergedPullRequest = (claude: FakeClaude): void =>
  writeFileSync(
    join(claude.bin, 'gh'),
    `#!/bin/sh\nprintf '%s' '${JSON.stringify({
      data: {
        repository: {
          issue: {
            closedByPullRequestsReferences: {
              nodes: [
                {
                  number: 300,
                  state: 'MERGED',
                  mergedAt: '2026-10-20T10:00:00Z',
                  url: 'u',
                },
              ],
            },
          },
        },
      },
    })}'\n`,
    { mode: 0o755 }
  );

test('a close-out in a linked worktree writes the record to the main checkout and prints its absolute path', () => {
  const root = setup();
  const linked = linkedCheckout(root);
  const claude = fakeClaude(linked);
  run(linked, claude, ['stop']);
  run(linked, claude, ['approve', 'approve']);
  mergedPullRequest(claude);

  const closed = run(linked, claude, [], ['--close']);

  assert.equal(closed.status, 0, closed.stderr);
  const record = join(realpathSync(root), '.local/agent-harness/runs/257');
  assert.ok(existsSync(join(record, 'record.json')));
  assert.equal(existsSync(join(linked, '.local/agent-harness/runs')), false);
  assert.equal(existsSync(work(linked)), false);
  assert.match(
    closed.stdout,
    new RegExp(
      `--body-file ${literally(join(record, 'issue-comment.md'))}$`,
      'm'
    )
  );
});
