# Pixel Guess

An image-guessing game for the web and mobile: a pixelated picture sharpens with every guess until you name the character. Play it at [pixelguessgame.com](https://pixelguessgame.com).

## Architecture

```mermaid
flowchart LR
    apis[TMDB, football-data APIs] -->|bun run refresh:data| shared[packages/shared]
    apis -->|bun run refresh:data: images| web[apps/web, React Router + Vite, prerendered]
    shared --> web
    shared --> mobile[apps/mobile, Expo]
    web -->|static release| droplet[Droplet, Cloudflare Tunnel]
    mobile -->|EAS| stores[App stores]
    mobile -->|images from pixelguessgame.com| droplet
```

A Turborepo with Bun workspaces. `packages/shared` holds the game rules, the round state machine and its `useGameRound` hook, the pixelation maths, the theme and the generated character data; both apps consume it as source, with no build step. The game images are WebP files in `apps/web/public/game-images`, served by the web container at `/game-images/<key>` behind the same Cloudflare cache; the web app requests them same-origin and the mobile app loads them from `https://pixelguessgame.com`, so they are not bundled into the app binary.

- Do not delete the image of a removed character: published store versions keep requesting the old keys.
- The workspace uses Bun's hoisted linker (`bunfig.toml`): the isolated linker installs Expo packages that peer on each other more than once, and expo-doctor rejects duplicate native modules.

## Getting started

Requires Docker only for the web app and the shared package.

```sh
docker compose up --watch
```

This installs the dependencies inside the container and serves the web app with the React Router dev server at http://localhost:5173; saving a file reloads the page. The first run also installs the lefthook hooks of [`@jubstaa/config`](https://github.com/Jubstaaa/configs), which run in the container: ESLint and Prettier on the staged files before each commit, and `typecheck` before each push. If they are missing, install them with `docker compose run --rm dev bunx lefthook install`. CI runs the full checks (format, lint, typecheck, test, knip, jscpd, depcruise and build); run them by hand before a large change with:

```sh
docker compose run --rm dev bun run verify
```

The Expo app is the one exception and runs on the host, because the iOS Simulator, Android emulator and Expo Go need direct access to the machine and the local network. It needs Bun and Node as pinned in `package.json` and `.node-version`:

```sh
bun install
bun run dev:mobile
```

### Environment

Only the data scripts need keys. Copy `packages/shared/.env.example` to `packages/shared/.env`: `TMDB_API_KEY` and `FOOTBALL_DATA_API_KEY` for `generate`.

## Development

```sh
docker compose run --rm dev bun run verify
```

The Playwright smoke test (every page in Chromium, Firefox and WebKit at desktop and mobile sizes) needs browsers and runs in CI on pull requests that change the web app. Lighthouse audits the live site every Monday with the shared score assertions and opens an issue when it fails (`lighthouse.yml`).

To refresh the game data, run `docker compose run --rm dev bun run refresh:data`; it rewrites `packages/shared/src/data` (never edit it by hand) and writes resized WebP images to `apps/web/public/game-images`; commit both, and the next web deploy publishes them.

Upgrade Expo one SDK at a time from `apps/mobile` with `bunx expo install expo@^<N>.0.0 --fix`, `bunx expo-doctor` and `bunx expo export --platform ios --platform android --platform web`, then read that SDK's changelog.

## Deployment

Every push to `main` runs the `deploy` job of `ci.yml` once `check` passed for that commit: the reusable `kamal-deploy` workflow of [deploy-actions](https://github.com/Jubstaaa/deploy-actions) builds the web image (`Dockerfile`: `bun run build:web` with the Sentry DSN and the release id, then `apps/web/dist/client` in an unprivileged nginx, `nginx.conf` with hashed `/assets/` cached for a year, `/game-images/` cached for 30 days, everything else revalidated, missing assets and images answered with 404, the security headers on every response, each page served as its prerendered HTML, unknown paths answered by `__spa-fallback.html`, `/up` for health checks), scans, pushes and attests it as `ghcr.io/jubstaaa/pixel-guess:<content hash>`, or reuses the image the pull request already built, pushed and scanned under the same hash, then deploys the verified image with [Kamal 2](https://kamal-deploy.org) (`config/deploy.yml`); a commit that changes nothing the image is built from (the deploy paths in `ci.yml` leave out `apps/mobile`, workflows, Markdown and dev tooling) deploys nothing. Kamal starts the new container next to the old one and moves kamal-proxy, which the Cloudflare Tunnel reaches, once `/up` answers. Cloudflare caches the HTML at the edge until the next release: after a healthy deploy the `kamal` action purges `pixelguessgame.com`, and a Playwright smoke test then opens `/`, `/how-to-play`, `/about` and `/flags/easy` on https://pixelguessgame.com in Chromium, Firefox and WebKit at desktop and mobile sizes, the same check pull requests run on their image. To roll back, run `rollback.yml` with an older commit SHA on main as `version`. The iOS app is versioned by release-please, the `release` job of `ci.yml` after `check`, from the commits that touch `apps/mobile`: merging its release pull request bumps `apps/mobile/package.json`, which `app.config.ts` reads as the app version, and tags the release. The published release runs `release-ios.yml`, which starts an EAS production build with automatic submission: EAS builds on its own macOS machines, uploads the build to TestFlight and emails the account if either step fails. Build numbers are kept and incremented by EAS. Sending a TestFlight build to App Review stays a manual step in App Store Connect. The workflow needs the `EXPO_TOKEN` and `SENTRY_AUTH_TOKEN` secrets; signing credentials and the App Store Connect API key are stored in EAS (`eas credentials`).

## Error reporting

Both apps report errors to Sentry in its EU region (projects `pixel-guess-web` and `pixel-guess-mobile`) with the privacy options in `apps/web/src/sentry.ts` and `apps/mobile/lib/sentry.ts`: no IP, user, cookies, request details or breadcrumbs, no sessions or tracing. Without a DSN nothing is sent.

- **Web:** `@sentry/react`, initialised in `apps/web/src/entry.client.tsx` from `VITE_SENTRY_DSN`, which `ci.yml` passes to the image build from the folder `/pixel-guess` of the Infisical project `public-env`; `release` is the release id, the content hash the image is tagged with.
- **Mobile:** `@sentry/react-native` with its Expo config plugin, initialised in `apps/mobile/app/_layout.tsx` from `EXPO_PUBLIC_SENTRY_DSN`, an EAS environment variable of the `production` environment. The plugin (`app.json`, project `pixel-guess-mobile` at `https://de.sentry.io/`) and `getSentryExpoConfig` in `metro.config.js` make each EAS production build upload the Hermes bundle and its source maps with debug IDs, under the release and dist the app reports at runtime. `release-ios.yml` copies the `SENTRY_AUTH_TOKEN` repository secret into the EAS `production` environment as a secret variable before the build starts.
- The store privacy answers list crash data and diagnostics (App Store privacy label, Play Data safety); keep them in step when what is sent changes.

## License

[MIT](LICENSE)
