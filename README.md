# Focus Hour - Time Tracking App

A beautiful, intuitive time tracking app with nature-themed rewards built with React Native and Expo.

## Features

### Focus Timer
- Circular timer with animated progress
- Preset durations: 15, 25, 30, 45, 60, 90 minutes
- Pause/Resume functionality
- Background timer support
- Haptic feedback

### Forest Collection
- Earn trees by completing focus sessions
- 10+ unique tree types with different rarities
- Tree details with session information
- Beautiful grid layout

### Statistics & Analytics
- Total focus time tracking
- Current and longest streaks
- Session completion rate
- Weekly focus breakdown
- Productivity insights

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Database**: Expo SQLite
- **Navigation**: Expo Router
- **Animation**: React Native Reanimated
- **Storage**: AsyncStorage
- **Charts**: Victory Native (simplified)

## Project Structure

```
frorest-mvp-finl/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx     # Focus screen
│   │   ├── forest.tsx    # Forest collection
│   │   └── stats.tsx     # Statistics
│   └── _layout.tsx       # Root layout
├── src/
│   ├── components/        # Reusable components
│   │   ├── timer/        # Timer components
│   │   ├── trees/        # Tree components
│   │   ├── charts/       # Chart components
│   │   └── common/       # Common UI components
│   ├── services/         # Business logic
│   │   └── database/     # SQLite services
│   ├── hooks/            # Custom React hooks
│   ├── types/            # TypeScript types
│   ├── utils/            # Helper functions
│   ├── theme/            # Design system
│   └── constants/        # App constants
└── assets/               # Images and animations
```

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn
- Expo CLI
- Android Studio (for Android) or Xcode (for iOS)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npx expo start
```

3. Run on Android:
```bash
npm run android
```

4. Run on iOS:
```bash
npm run ios
```

## Database Schema

The app uses SQLite for local data storage with the following tables:

- **sessions**: Focus session records
- **user_trees**: Earned trees collection
- **daily_stats**: Daily statistics aggregation
- **user_settings**: User preferences

## Features Implementation

### Sprint 1 (Completed)
- ✅ Project structure setup
- ✅ Design system (colors, typography, spacing)
- ✅ Timer functionality with animations
- ✅ Database integration
- ✅ Session tracking

### Sprint 2 (Completed)
- ✅ Tree reward system
- ✅ Forest collection view
- ✅ Statistics dashboard
- ✅ Weekly analytics

### Future Enhancements
- Background notifications
- Stopwatch mode
- Category tagging
- Cloud sync
- Social features
- Widgets

## Design Philosophy

- **Visual Language**: Modern, clean UI with purple theme (#7B68EE)
- **Micro-animations**: Smooth transitions and haptic feedback
- **UX Priority**: Minimal taps to start sessions
- **Inspiration**: Pomótimer, Forest app

## Color Palette

- Primary: #7B68EE (Purple)
- Secondary: #FFD166 (Yellow)
- Success: #48BB78 (Green)
- Background: #F5F7FA (Light Gray)

## Contributing

This is a personal project built following the PROJECT_PLAN.md specifications.

## License

Private project - All rights reserved

