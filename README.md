# FuriApp

FuriApp is a new Android-first mobile app built with Expo, React Native, and TypeScript. The same codebase can target iOS later.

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

GitHub Actions runs these checks for pull requests and pushes to `main`. `npm run check` runs all three locally.

## Project structure

- `src/app/` — screens and navigation routes managed by Expo Router
- `src/components/` — reusable interface components
- `src/constants/` — shared app values and theme settings
- `src/hooks/` — reusable React hooks
- `__tests__/` — Jest tests for app behavior
- `assets/` — app images and icons

`AGENTS.md` contains project-specific guidance for AI coding assistants, including Expo SDK 58 commands and documentation workflow.

## Builds and releases

Android builds use Expo Build (EAS Build). The permanent Android application ID is `com.calarandir.furiapp`. Build profiles are defined in `eas.json`: `preview` creates an installable APK for internal testing, and `production` creates a store-ready build with automatic build-number increments.\n\nBefore the first cloud build, the repository must be linked to an Expo project (`extra.eas.projectId`) and an Expo account must be connected. This one-time initialization and the first build still require Expo account access; no credentials or access tokens belong in the repository. Store submission will be configured separately.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
