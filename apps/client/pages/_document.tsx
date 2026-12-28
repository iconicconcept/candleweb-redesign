import { Html, Head, Main, NextScript } from 'next/document'

/* One preference for the whole product, applied before first paint so neither
   the landing pages nor the dashboard flash the wrong theme.

   Both attributes are set from the same value: the public stylesheets key off
   `data-site-theme`, the dashboard's off `data-theme`. Dark is the default.
   Earlier builds stored "light" for every visitor on arrival, so a stored
   "light" only counts alongside `cw-theme-picked`, which the toggle sets. */
const themeScript = `var k='dark';try{if(localStorage.getItem('cw-theme')==='light'&&localStorage.getItem('cw-theme-picked')==='1')k='light';}catch(e){}var d=document.documentElement;d.dataset.theme=k;d.dataset.siteTheme=k;`

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* The site fonts. The @import lines in the CSS files end up mid-file in
            the production bundle, where browsers ignore them. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
