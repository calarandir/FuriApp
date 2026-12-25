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

Android builds will use Expo Build (formerly EAS Build). Before the first cloud build, configure the permanent Android application ID and connect an Expo account. Store submission and distribution will be set up in a later step.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
