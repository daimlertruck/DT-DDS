// The checkouts of a repository: its main checkout and its linked worktrees, as
// `git worktree list --porcelain` lists them (the main checkout first). Git reports real paths, so a
// root is compared by its real path.

import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';

export interface Checkout {
  readonly path: string;
  readonly bare: boolean;
}

export const checkoutsFrom = (porcelain: string): Checkout[] =>
  porcelain.split(/\n{2,}/).flatMap((block) => {
    const lines = block.split('\n');
    const head = lines.find((line) => line.startsWith('worktree '));
    return head === undefined
      ? []
      : [
          {
            path: head.slice('worktree '.length),
            bare: lines.includes('bare'),
          },
        ];
  });

const checkoutsOf = (root: string): Checkout[] => {
  const result = spawnSync('git', ['worktree', 'list', '--porcelain'], {
    cwd: root,
    encoding: 'utf8',
  });
  return result.status === 0 ? checkoutsFrom(result.stdout) : [];
};

const realPathOf = (path: string): string => {
  try {
    return realpathSync(path);
  } catch {
    return path;
  }
};

const isRoot = (root: string, path: string): boolean =>
  realPathOf(path) === realPathOf(root);

// The root itself when it is the main checkout, is bare or is outside git.
export const mainCheckoutOf = (root: string): string => {
  const [main] = checkoutsOf(root);
  return main === undefined || main.bare || isRoot(root, main.path)
    ? root
    : main.path;
};

export const otherCheckoutsOf = (root: string): string[] =>
  checkoutsOf(root)
    .filter(({ path, bare }) => !bare && !isRoot(root, path))
    .map(({ path }) => path);
