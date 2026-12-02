# Hostinger static deployment

Build the static site from the repository root:

```sh
npm run build:hostinger
```

Upload the **contents** of `dist/hostinger/client/` to Hostinger's `public_html/`
directory. The build includes the root `index.html`, static assets, and an
`.htaccess` rule that routes deep links back to the SPA entry point.

Set `PUBLIC_SITE_ORIGIN` to the canonical site origin (for example,
`https://www.example.com`) before building so canonical and Open Graph URLs
use the live domain.

This static deployment does not run the Node server, `/api/*` routes,
`robots.txt`, `sitemap.xml`, `llms.txt`, or WebSocket services. Use the regular
`npm run build` output and a Node.js host if those server features are required.
