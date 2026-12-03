import emotionNormalizeImport from 'emotion-normalize';

import { css, type SerializedStyles } from '@emotion/react';

import { CustomTheme as Theme } from '@dt-dds/themes';

type NormalizeImport = SerializedStyles | { default: SerializedStyles };

// emotion-normalize is CommonJS: Node-native ESM imports its whole
// exports object, `{ default: <styles> }`; bundlers unwrap it.
const normalizeImport = emotionNormalizeImport as NormalizeImport;
const emotionNormalize =
  'default' in normalizeImport ? normalizeImport.default : normalizeImport;

// Pass theme as argument
export const globalStyles = (theme: Theme) => css`
  ${emotionNormalize}

  *,
  *:before,
  *:after {
    box-sizing: inherit;
    padding: 0;
    margin: 0;
  }

  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: greyscale;
    font-family: ${theme.fontFamily.default};
    box-sizing: border-box;
  }

  body {
    font-family: ${theme.fontFamily.default};
    width: 100%;
    min-height: 100vh;

    ${theme.fontStyles.bodyLgRegular}
  }

  a {
    text-decoration: none;
    cursor: pointer;
  }
`;
