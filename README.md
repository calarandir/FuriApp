# FuriApp

FuriApp is an Android-first mobile app built with Expo, React Native, and TypeScript. The same codebase can target iOS later.

## Start developing

Use Node.js 26 and npm. Install [Expo Go](https://expo.dev/go) on an Android phone, then run:

```sh
npm ci
npm start
```

Scan the QR code shown in the terminal with Expo Go. For an Android emulator, run `npm run android`. An iOS simulator requires macOS; a physical iPhone can use Expo Go for development.

## Quality checks

```sh
npm run lint
npm run typecheck
npm test -- --ci
```

GitHub Actions runs these checks on every push to a non-main branch and for pull requests targeting `main`.

## Project structure

- `src/app/` — screens and navigation routes managed by Expo Router
- `src/components/` — reusable interface components
- `src/constants/` — shared app values and theme settings
- `src/hooks/` — reusable React hooks
- `__tests__/` — Jest tests for app behavior
- `assets/` — app images and icons

`AGENTS.md` contains project-specific guidance for AI coding assistants, including Expo SDK 58 commands and documentation workflow.

## Android builds, updates, and releases

The permanent Android application ID is `com.calarandir.furiapp`. The EAS `preview` profile creates a signed, installable APK. Its Android build number is incremented remotely by EAS.

### Publish a new version

1. Increase `expo.version` in `app.json` (for example, from `1.0.0` to `1.0.1`) and commit the change to `main`.
2. Open **Actions → Android release → Run workflow**.
3. Enter the same version without the leading `v`, for example `1.0.1`.
4. The workflow checks the version, runs lint, TypeScript and tests, builds the signed APK with EAS, and publishes a public GitHub Release named `v1.0.1` with the APK attached.

The workflow must be started from `main`. It stops before building if the version does not match `app.json` or the release tag already exists.

### Install updates

On Android, FuriApp checks the latest public GitHub Release when the home screen opens. If a newer version with an APK is available, the app displays an update notice. Tapping the download button opens the APK download; Android then asks the user to confirm installation. Depending on Android settings, the browser may need permission to install unknown apps.

Android does not permit an ordinary app to silently install another APK. The update must use the Android package installer and user confirmation. Updates also require the APK to be signed with the same EAS Android signing key as the installed app. Keep using the same EAS project and signing credentials for every release.

The public release feed is read without a GitHub token. The repository and its releases are currently public.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
