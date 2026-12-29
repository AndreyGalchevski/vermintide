import NextHead from 'next/head';

interface Props {
  path: string;
  pageTitle: string;
  pageDescription: string;
}

export default function Head({ path, pageTitle, pageDescription }: Props) {
  return (
    <NextHead>
      <title>{pageTitle}</title>
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="canonical" href={`https://vermintide.band${path}`} />
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content={pageDescription} />

      <meta name="og:url" content={`https://vermintide.band${path}`} />
      <meta name="og:type" content="website" />
      <meta name="og:site_name" content="Vermintide" />
      <meta name="og:title" content={pageTitle} />
      <meta name="og:description" content={pageDescription} />
      <meta name="theme-color" content="#ff65c5" />
      <meta
        name="og:image"
        content="https://res.cloudinary.com/dqvimfd8b/image/upload/v1798555250/vermintide/vermin-pink.webp"
      />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
    </NextHead>
  );
}
