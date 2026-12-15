import assert from 'node:assert/strict';
import { mkdtempSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import {
  checkoutsFrom,
  mainCheckoutOf,
  otherCheckoutsOf,
} from './checkouts.mts';
import { createGitRepo, git } from './test-support.mts';

const linkedCheckout = (root: string): string => {
  const path = join(mkdtempSync(join(tmpdir(), 'checkout-')), 'linked');
  git(root, 'worktree', 'add', '-q', '-b', 'linked', path);
  return path;
};

test('reads the checkouts from `git worktree list --porcelain`, the main checkout first', () => {
  const porcelain = [
    'worktree /repo',
    'HEAD 1111111111111111111111111111111111111111',
    'branch refs/heads/main',
    '',
    'worktree /repo.worktrees/a',
    'HEAD 2222222222222222222222222222222222222222',
    'detached',
    'prunable gitdir file points to non-existent location',
    '',
  ].join('\n');

  assert.deepEqual(checkoutsFrom(porcelain), [
    { path: '/repo', bare: false },
    { path: '/repo.worktrees/a', bare: false },
  ]);
});

test('a bare main repository is marked bare', () => {
  const porcelain =
    'worktree /repo.git\nbare\n\nworktree /wt\nHEAD 1\nbranch refs/heads/x\n';

  assert.deepEqual(checkoutsFrom(porcelain), [
    { path: '/repo.git', bare: true },
    { path: '/wt', bare: false },
  ]);
});

test('from a linked worktree, the main checkout is the repo it was added to, and the only other checkout', () => {
  const root = createGitRepo();
  const linked = linkedCheckout(root);

  assert.equal(realpathSync(mainCheckoutOf(linked)), realpathSync(root));
  assert.deepEqual(
    otherCheckoutsOf(linked).map((path) => realpathSync(path)),
    [realpathSync(root)]
  );
});

test('in the main checkout, the main checkout is the root as given', () => {
  const root = createGitRepo();
  const linked = linkedCheckout(root);

  assert.equal(mainCheckoutOf(root), root);
  assert.deepEqual(
    otherCheckoutsOf(root).map((path) => realpathSync(path)),
    [realpathSync(linked)]
  );
});

test('in a bare repository, a linked worktree is its own main checkout and the bare repository is no other checkout', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bare-'));
  const bare = join(dir, 'repo.git');
  git(dir, 'clone', '-q', '--bare', createGitRepo(), bare);
  const one = join(dir, 'one');
  const two = join(dir, 'two');
  git(bare, 'worktree', 'add', '-q', '-b', 'one', one);
  git(bare, 'worktree', 'add', '-q', '-b', 'two', two);

  assert.equal(mainCheckoutOf(one), one);
  assert.deepEqual(
    otherCheckoutsOf(one).map((path) => realpathSync(path)),
    [realpathSync(two)]
  );
});

test('outside a git repository, the root is its own main checkout and has no other', () => {
  const root = mkdtempSync(join(tmpdir(), 'no-git-'));

  assert.equal(mainCheckoutOf(root), root);
  assert.deepEqual(otherCheckoutsOf(root), []);
});
