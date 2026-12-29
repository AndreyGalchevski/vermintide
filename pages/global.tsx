import { createGlobalStyle, type VermintideTheme } from 'styled-components';
import { normalize } from 'styled-normalize';

const GlobalStyles = createGlobalStyle<{ theme: VermintideTheme }>`
  ${normalize}

  html, body {
    padding: 0;
    margin: 0;
    font-family: ${({ theme }) => theme.fontBody};
    overflow-x: hidden;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  * {
    box-sizing: border-box;
  }

  ::selection {
    background: ${({ theme }) => theme.accent};
    color: ${({ theme }) => theme.primary};
  }

  body {
    background-color: ${({ theme }) => theme.secondary};
    color: ${({ theme }) => theme.primary};
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  ::-webkit-scrollbar {
    width: 12px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.primary};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.accent};
    border: 2px solid ${({ theme }) => theme.primary};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.secondary};
  }

  .yt-lite {
    width: 100%;
    aspect-ratio: 16 / 9;
    height: auto;
    border-radius: 0;
    background-color: ${({ theme }) => theme.primary};
  }
`;

export default GlobalStyles;
