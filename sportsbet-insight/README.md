# SportsBet Insight (Expo / React Native)

A cross-platform mobile app scaffold providing sports betting insights with mock data: upcoming games, AI picks with risk assessment, and curated news. Built with Expo, expo-router, React Query, and React Native Paper.

## Quick Start

```bash
# 1) Install dependencies
npm install

# 2) Start the app (choose iOS/Android/Web)
npm run start
# or
npm run ios
npm run android
npm run web
```

Open the Expo DevTools URL printed in the terminal and run on a simulator or Expo Go.

## Features (per PRD)
- Upcoming Game Predictions: mock list with odds (moneyline, spread, O/U).
- AI Picks with Risk: Low/Medium/High, probability bar, rationale.
- Breaking News & Insider Stories: searchable and filterable list.
- Game Detail: odds, AI picks and risk section.
- Profile: subscription card and basic history placeholder.

## Tech
- Expo SDK 54, expo-router 6
- React Native 0.81, React 19
- React Query (data fetching/cache)
- React Native Paper (UI)
- Zustand (reserved for local state)

## Env & Data
- Mock-first setup. Toggle with `EXPO_PUBLIC_USE_MOCKS` (default true).

```bash
# .env (optional)
EXPO_PUBLIC_USE_MOCKS=true
```

Data sources in `mocks/` and service layer in `services/api.ts`.

## Project Structure
```
app/
  _layout.tsx           # providers + theme + stack
  (tabs)/               # tabs: Home (index), News (two), Profile
    _layout.tsx
    index.tsx           # Home: games, picks, news preview
    two.tsx             # News: filters + search
    profile.tsx         # Profile: subscription + history
  game/[id].tsx         # Game detail
components/ui/          # GameCard, AIPickCard, NewsCard, RiskBadge
mocks/                  # mock data
services/               # api client
types/                  # domain types
```

## Next Steps
- Wire real sports odds API (e.g., OddsAPI) and news provider.
- Add Firebase/AWS Amplify auth and premium subscription paywall.
- Implement AI model endpoint and risk assessment logic.
- Add tests and CI, implement performance optimizations for large lists.

## License
MIT
