import type { AppProps } from 'next/app';
import { useRef, useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { Burger, Menu } from '../components';
import useOnClickOutside from '../hooks/useOnClickOutside';
import theme from '../utils/theme';
import GlobalStyles from './global';

import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

const VermintideApp = ({ Component, pageProps }: AppProps) => {
  const [open, setOpen] = useState(false);
  const burgerMenuRef = useRef<HTMLDivElement>(null);

  useOnClickOutside(burgerMenuRef, () => setOpen(false));

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles theme={theme} />
      <div ref={burgerMenuRef}>
        <Burger open={open} setOpen={setOpen} />
        <Menu open={open} setOpen={setOpen} />
      </div>
      <Component {...pageProps} />
    </ThemeProvider>
  );
};

export default VermintideApp;
