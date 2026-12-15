// A word in a command printed for the human to paste: as it is when every character is safe,
// otherwise single-quoted, so a path with a space or a quote reaches the command whole.
export const shellWord = (word: string): string =>
  /^[\w@%+=:,./-]+$/.test(word) ? word : `'${word.replaceAll("'", "'\\''")}'`;
