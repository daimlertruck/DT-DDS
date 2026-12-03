/* eslint-disable @typescript-eslint/no-require-imports */
import { css } from '@emotion/react';

import { defaultTheme as theme } from '@dt-dds/themes';

import type { globalStyles as GlobalStyles } from '../globalStyles';

const normalize = css`
  html {
    -webkit-text-size-adjust: 100%;
  }
`;

const loadGlobalStyles = (normalizeModule: object) => {
  let globalStyles: typeof GlobalStyles | undefined;

  jest.isolateModules(() => {
    jest.doMock('emotion-normalize', () => normalizeModule);
    ({ globalStyles } = require('../globalStyles'));
  });

  if (!globalStyles) {
    throw new Error('globalStyles did not load');
  }

  return globalStyles;
};

describe('globalStyles', () => {
  afterEach(() => {
    jest.dontMock('emotion-normalize');
  });

  it('should include the normalize styles when the import is the styles', () => {
    const globalStyles = loadGlobalStyles({
      __esModule: true,
      default: normalize,
    });

    const { styles } = globalStyles(theme);

    expect(styles).toContain(normalize.styles);
    expect(styles).not.toMatch(/default\s*\{/);
  });

  // Node-native ESM imports the CommonJS emotion-normalize as its whole
  // exports object, so the default import is `{ default: <styles> }`.
  it('should include the normalize styles when the import carries default', () => {
    const globalStyles = loadGlobalStyles({
      __esModule: true,
      default: { __esModule: true, default: normalize },
    });

    const { styles } = globalStyles(theme);

    expect(styles).toContain(normalize.styles);
    expect(styles).not.toMatch(/default\s*\{/);
  });
});
