import assert from 'node:assert/strict';
import {
  existsSync,
  mkdtempSync,
  realpathSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import {
  fakeClaude,
  linkedCheckout,
  run,
  setup,
  stateOf,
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

interface TwoCheckouts {
  readonly root: string;
  readonly linked: string;
  readonly claude: FakeClaude;
}

// A repo at a path with a space, so a printed path only pastes whole when it is quoted.
const spacedSetup = (): string => {
  const spaced = join(mkdtempSync(join(tmpdir(), 'spaced-')), 'main checkout');
  renameSync(setup(), spaced);
  return spaced;
};

// The main checkout holds run 257, stopped at its first gate; a linked worktree holds none.
const runInMainCheckout = (): TwoCheckouts => {
  const root = spacedSetup();
  run(root, fakeClaude(root), ['stop']);
  const linked = linkedCheckout(root);
  return { root, linked, claude: fakeClaude(linked) };
};

// A refusal starts no session, writes no work dir here and leaves the other run pending.
const assertNothingRan = ({ root, linked, claude }: TwoCheckouts): void => {
  assert.deepEqual(claude.calls(), []);
  assert.equal(existsSync(work(linked)), false);
  assert.equal(stateOf(root).pending?.gate, 'G1+G3');
};

// The main checkout holds a run of 257, and the linked worktree its own, started with --fresh and
// stopped at its first gate.
const freshRunInLinkedCheckout = (): TwoCheckouts => {
  const root = setup();
  run(root, fakeClaude(root), ['stop']);
  const linked = linkedCheckout(root);
  const claude = fakeClaude(linked);
  run(linked, claude, ['stop'], ['--fresh']);
  return { root, linked, claude };
};

test('a start is refused where another checkout holds the run, and names that checkout quoted for the shell', () => {
  const checkouts = runInMainCheckout();
  const main = literally(realpathSync(checkouts.root));

  const started = run(checkouts.linked, checkouts.claude, []);

  assert.equal(started.status, 1);
  assert.match(
    started.stderr,
    new RegExp(
      `issue 257 has a run in another checkout \\(${main}\\): pass --root '${main}' to resume or close it, or --fresh to start a new run here`
    )
  );
  assertNothingRan(checkouts);
});

test('a --decide is refused where another checkout holds the run, and names that checkout quoted for the shell', () => {
  const checkouts = runInMainCheckout();
  const main = literally(realpathSync(checkouts.root));

  const decided = run(
    checkouts.linked,
    checkouts.claude,
    [],
    ['--decide', 'approve']
  );

  assert.equal(decided.status, 2);
  assert.match(
    decided.stderr,
    new RegExp(
      `no gate is pending for 257 in this checkout; its run is in ${main}: pass the same reply with --root '${main}'`
    )
  );
  assertNothingRan(checkouts);
});

test('a --close is refused where another checkout holds the run, and names that checkout quoted for the shell', () => {
  const checkouts = runInMainCheckout();
  const main = literally(realpathSync(checkouts.root));

  const closed = run(checkouts.linked, checkouts.claude, [], ['--close']);

  assert.equal(closed.status, 1);
  assert.match(
    closed.stderr,
    new RegExp(
      `--close: no run state for 257 in this checkout; its run is in ${main}: pass --root '${main}'`
    )
  );
  assertNothingRan(checkouts);
});

test('--fresh starts a new run here although another checkout holds one', () => {
  const root = setup();
  run(root, fakeClaude(root), ['stop']);
  const linked = linkedCheckout(root);

  const result = run(linked, fakeClaude(linked), ['stop'], ['--fresh']);

  assert.equal(result.status, 0, result.stderr);
  assert.equal(stateOf(linked).pending?.gate, 'G1+G3');
});

test('a run started here with --fresh resumes here although another checkout holds one', () => {
  const { linked, claude } = freshRunInLinkedCheckout();

  const resumed = run(linked, claude, ['stop']);

  assert.equal(resumed.status, 0, resumed.stderr);
  assert.equal(stateOf(linked).pending?.gate, 'G1+G3');
});

test('a run started here with --fresh takes a --decide here although another checkout holds one', () => {
  const { linked, claude } = freshRunInLinkedCheckout();

  const decided = run(linked, claude, [], ['--decide', 'stop']);

  assert.equal(decided.status, 0, decided.stderr);
  assert.equal(stateOf(linked).pending?.gate, 'G1+G3');
});

test('a close-out in a linked worktree writes the record to the main checkout and prints its absolute path quoted for the shell', () => {
  const root = spacedSetup();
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
      `--body-file '${literally(join(record, 'issue-comment.md'))}'$`,
      'm'
    )
  );
});
