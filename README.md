# NITW Hostel Complaints for Android

The Android app for reporting and following hostel complaints at NIT Warangal. It is an unofficial student project and is not run or endorsed by the institute.

It is the web client of [nitw-complaints-app](https://github.com/Akashvxrma/nitw-complaints-app) inside a native [Capacitor](https://capacitorjs.com) 9 project. [PLAN.md](PLAN.md) explains the design.

| Path | What it is |
|---|---|
| `apps/web` | The client. `src/native` holds the parts that differ inside the app |
| `apps/web/android` | The Android project |
| `apps/api` | A pinned copy of the API, for its types and for running locally. It is never deployed from here |
| `packages/shared` | Shared types and hostel data |

[![CI](https://github.com/Akashvxrma/nitw-complaints-android/actions/workflows/ci.yml/badge.svg)](https://github.com/Akashvxrma/nitw-complaints-android/actions/workflows/ci.yml)

**Status: demonstration.** It has run on an Android emulator only, not yet on a real phone, and there is no hosted API, so it is not ready for real users. See [Known limits](#known-limits).

There is also an [iPhone app](https://github.com/Akashvxrma/nitw-complaints-ios). The website and the API are in [nitw-complaints-app](https://github.com/Akashvxrma/nitw-complaints-app).

## What it does

- **Report** a problem with a photo and its exact place. Faces the phone finds are blurred before the photo leaves it, and the sender checks the picture.
- **Follow** it: everyone in the hostel sees what is broken, can upvote it, and sees how late the repair is.
- **Look around** the hostel in 3D and open a floor to see its problems.
- **Call** the right office: the institute's published hostel, security and health contacts, and the national helplines.
- **Leave**: anyone can delete their account inside the app.
- **Staff** get one queue, most urgent first. Late work goes up to the warden, then the chief warden.

Ragging and harassment do not belong here. Those go to the anti-ragging committee and the Internal Complaints Committee.

<!-- media -->
## See it

Recorded on an Android 16 emulator with made-up sample data. **[Presentation, 75 seconds](docs/media/presentation.mp4)** · [Screen recording](docs/media/demo.mp4) · [How to show it to people](docs/DEMO.md)

<img src="docs/media/demo.webp" width="250" alt="Short preview of the walkthrough">

| Sign in | What is broken | A late repair | 3D building |
|---|---|---|---|
| <img src="docs/media/01-sign-in.webp" width="190" alt="Sign in"> | <img src="docs/media/02-feed.webp" width="190" alt="What is broken"> | <img src="docs/media/03-late-report.webp" width="190" alt="A late repair"> | <img src="docs/media/04-building-3d.webp" width="190" alt="3D building"> |

| One floor | The figures | Faces check | Report received |
|---|---|---|---|
| <img src="docs/media/05-floor-plan.webp" width="190" alt="One floor"> | <img src="docs/media/06-metrics.webp" width="190" alt="The figures"> | <img src="docs/media/10-privacy-check.webp" width="190" alt="Faces check"> | <img src="docs/media/13-received.webp" width="190" alt="Report received"> |

| Follow a report | Staff queue | Being fixed | Dark theme |
|---|---|---|---|
| <img src="docs/media/14-follow.webp" width="190" alt="Follow a report"> | <img src="docs/media/15-staff-queue.webp" width="190" alt="Staff queue"> | <img src="docs/media/17-being-fixed.webp" width="190" alt="Being fixed"> | <img src="docs/media/18-dark-theme.webp" width="190" alt="Dark theme"> |

[`demo/`](demo) is the walkthrough behind these pictures. Run the **Demo** workflow under Actions to repeat it on the newest build.
<!-- /media -->

## Try it without building

Download the APK from the [releases](https://github.com/Akashvxrma/nitw-complaints-android/releases). It has sample accounts and needs the API running on your computer: follow step 1 below, then

```bash
adb install hostel-complaints-demo.apk
adb reverse tcp:8787 tcp:8787
```

## Run it locally

You need Node 24+, pnpm (the version in `package.json`), JDK 21, and Android Studio with the Android 37 SDK.

1. Install the packages, then start the local API with sample data. Leave it running.

   ```bash
   pnpm install
   pnpm demo
   ```

2. In a second terminal, build the client and install the debug app on a running emulator, or a phone on USB with USB debugging on:

   ```bash
   cd apps/web
   VITE_NATIVE=true VITE_API_URL=http://localhost:8787 VITE_DEV_SIGN_IN=true pnpm build
   pnpm exec cap sync android
   cd android && ./gradlew installDebug
   adb reverse tcp:8787 tcp:8787   # again after each reconnect
   ```

`adb reverse` lets the phone or emulator reach the API on your computer as `localhost`.

Run the build and `cap sync` again after every change to the client. Plain `http://` works only in debug builds.

CI also builds this debug APK on every push. It is kept for 14 days, and downloading it needs a GitHub account.

## Environment variables

They are read when the client is built and end up inside the app, so none of them may hold a secret. Set them in the shell or in `apps/web/.env.local`.

| Variable | Value |
|---|---|
| `VITE_NATIVE` | Always `true` for the app. Adds the content security policy and leaves out the service worker |
| `VITE_API_URL` | Address of the API. Always set it. Release builds need `https://` |
| `VITE_GOOGLE_CLIENT_ID` | The **web** OAuth client ID, not the Android one |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key |
| `VITE_PUBLIC_WEB_URL` | Address of the website, used in shared links and QR tags |
| `VITE_DEV_SIGN_IN` | `true` shows the sample accounts. Debug builds only; never set it for a release |

## Google sign-in

In one Google Cloud project, create:

1. A web OAuth client. Its ID is `VITE_GOOGLE_CLIENT_ID`, and the API must accept the same ID.
2. An Android OAuth client for the package `io.github.akashvxrma.nitwcomplaints`, with the SHA-1 of the key that signs the app. `./gradlew signingReport` prints it. Each signing key needs its own client: your debug key, your release key and, on Google Play, the Play App Signing key.

CI makes a new debug key on every run, so Google sign-in does not work in its APK.

## Release signing

Create a keystore once, keep it outside the repository, and back it up. Then create `apps/web/android/keystore.properties`:

```properties
storeFile=/absolute/path/to/release.jks
storePassword=...
keyAlias=...
keyPassword=...
```

Git ignores this file and all keystores. Build with `./gradlew bundleRelease` for Google Play or `./gradlew assembleRelease` for an APK. Without `keystore.properties` the release build is unsigned and cannot be installed. Raise `versionCode` in `app/build.gradle` for every release.

## Links

The app opens `nitwcomplaints://` links, for example `nitwcomplaints://i/<id>` for a complaint. `https://` links open in the browser: Android App Links need a domain that serves `/.well-known/assetlinks.json`, and the project has no domain yet.

## Known limits

- There is no hosted API yet, so the app works only against one you run yourself.
- Google sign-in needs the OAuth clients described above.
- No build has been tested on a real phone. The camera, QR scanning, face blurring on a real photo and offline sending are unchecked.
- The contacts come from public NITW pages ([sources](docs/contact-sources.md)). The offices have not confirmed them yet.
- There has been no independent security review.

See [CONTRIBUTING.md](CONTRIBUTING.md) before changing anything, and [SECURITY.md](SECURITY.md) to report a vulnerability. Released under the [MIT License](LICENSE).
