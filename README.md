# demo-angular

An Angular app, used to show deploying from Git in Plesk. Plesk builds it with `npm run build` and serves the result.

The `ssr` branch is the same app with server-side rendering. Plesk takes Angular for a static site, so that one also
needs, on the Node.js dashboard: the start command `npm run start`, `NG_ALLOWED_HOSTS` set to the site's domain, the
document root set to `dist/demo-angular/browser`, and Node.js enabled.
