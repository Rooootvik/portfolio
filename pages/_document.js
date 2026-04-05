import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" data-theme="dark">
      <Head>
        <meta charSet="UTF-8" />
        {/* <meta name="description" content="Arjun Sharma — Senior Backend Engineer & Full-Stack Developer. Building scalable systems and beautiful interfaces." /> */}
                <meta name="description" content="Rutvik Waghmare - AI Engineer building intelligent systems, scalable ML solutions, and real-world products powered by data and automation" />

        <meta name="keywords" content="backend engineer, full stack developer, React, Go, Rust, Node.js, portfolio" />
        <meta name="author" content="Rutvik Waghmare" />
        <meta property="og:title" content="Rutvik Waghmare — AI Engineer" />
        <meta property="og:description" content="Building scalable systems and beautiful interfaces." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}