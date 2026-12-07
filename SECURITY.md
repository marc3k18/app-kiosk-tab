# Security policy

## Supported versions

Only the latest version on the `main` branch is maintained.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Use GitHub's private vulnerability reporting instead: on this repository, go to **Security**, then **Report a vulnerability**.

## Deployment notes

- Serve the page on your local network only. Do not expose it to the Internet or through a tunnel.
- Use a dedicated, non-administrator Home Assistant user for the tablet.
- Keep `jeton.js` (the long-lived token) and `local.js` (per-site settings) outside the repository, served only to the tablet's network.
- Set a Content-Security-Policy header that only allows your Home Assistant host (see `deploy/apache-site.conf.example`).
