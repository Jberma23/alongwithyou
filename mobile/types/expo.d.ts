// Ambient types for the imports TypeScript cannot resolve on its own: the CSS
// modules under src/, and the React Native Web globals.
//
// Expo supplies these by generating expo-env.d.ts, but that file is gitignored
// and is only written when the CLI runs, so `npm run typecheck` failed on a
// fresh clone until someone had started the dev server at least once. Holding
// the reference here instead makes the check standalone. It is the same single
// line Expo generates, so the two coexist without conflicting.

/// <reference types="expo/types" />
