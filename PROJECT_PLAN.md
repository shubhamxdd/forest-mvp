# Focus Hour - Project Plan

**Last Updated:** January 31, 2026

---

## 📱 Project Overview

**App Name:** Focus Hour (TBD)  
**Platform:** Android (React Native + Expo)  
**Tech Stack:** React Native, TypeScript, Expo  
**Core Value:** Beautiful, intuitive time tracking with nature-themed rewards and detailed analytics

---

## 🎨 Design Philosophy

- **Visual Language:** Modern, clean UI with purple theme (#7B68EE primary)
- **Micro-animations:** Smooth transitions, haptic feedback, delightful interactions
- **UX Priority:** Minimal taps to start session, clear feedback, celebration moments
- **Inspiration:** Pomótimer design (attached screenshot)

---

## 🛠️ Tech Stack

### Core Framework

- **React Native** (0.81.5)
- **Expo** (~54.0) - managed workflow
- **TypeScript** (~5.9.2)
- **Expo Router** (file-based routing)

### Animation & Interactions

- ✅ **React Native Reanimated** (~4.1.1) - already installed
- ✅ **React Native Gesture Handler** (~2.28.0) - already installed
- **Expo Haptics** (~15.0.8) - haptic feedback
- **Lottie** - complex animations (trees growing, celebrations)

### Data & Storage

- **Expo SQLite** - local database for sessions/trees/stats
- **@react-native-async-storage/async-storage** - user preferences
- **Expo FileSystem** - potential data export

### Charts & Visualization

- **Victory Native** - beautiful charts (recommended for React Native)
- OR **React Native Chart Kit** (alternative)
- **React Native SVG** - custom visualizations

### Background & Notifications

- **Expo Notifications** - timer alerts, session reminders
- **Expo Background Fetch** - background timer tracking
- **Expo Task Manager** - keep timer alive

### UI Components

- **React Native Paper** OR **NativeBase** - optional UI library
- Custom components for brand consistency

---

## 📂 Project Structure

```
forest/
├── app/                          # Expo Router (file-based routing)
│   ├── (tabs)/                   # Tab navigation
│   │   ├── focus.tsx            # Timer/Stopwatch screen
│   │   ├── forest.tsx           # Tree collection screen
│   │   └── stats.tsx            # Analytics screen
│   ├── _layout.tsx              # Root layout
│   └── modal.tsx                # Modals (tree details, settings)
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── timer/
│   │   │   ├── CircularTimer.tsx
│   │   │   ├── TimerControls.tsx
│   │   │   └── DurationPicker.tsx
│   │   ├── trees/
│   │   │   ├── TreeCard.tsx
│   │   │   ├── TreeGrowth.tsx
│   │   │   └── ForestGrid.tsx
│   │   ├── charts/
│   │   │   ├── BarChart.tsx
│   │   │   ├── HeatMap.tsx
│   │   │   └── LineChart.tsx
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── AnimatedPressable.tsx
│   ├── screens/                 # Screen components (if not using Expo Router directly)
│   ├── services/                # Business logic & data access
│   │   ├── database/
│   │   │   ├── schema.ts
│   │   │   ├── sessionService.ts
│   │   │   ├── treeService.ts
│   │   │   └── statsService.ts
│   │   ├── timer/
│   │   │   ├── timerManager.ts
│   │   │   └── backgroundTimer.ts
│   │   └── notifications/
│   │       └── notificationService.ts
│   ├── hooks/                   # Custom React hooks
│   │   ├── useTimer.ts
│   │   ├── useDatabase.ts
│   │   ├── useStats.ts
│   │   └── useAnimation.ts
│   ├── types/                   # TypeScript types
│   │   ├── session.ts
│   │   ├── tree.ts
│   │   ├── stats.ts
│   │   └── navigation.ts
│   ├── utils/                   # Helper functions
│   │   ├── time.ts
│   │   ├── analytics.ts
│   │   └── formatting.ts
│   ├── theme/                   # Design system
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   └── animations.ts
│   └── constants/
│       ├── trees.ts             # Tree types, unlock criteria
│       └── durations.ts         # Preset timer durations
├── assets/
│   ├── images/
│   │   └── trees/               # Tree illustrations
│   ├── animations/              # Lottie JSON files
│   └── sounds/                  # Optional ambient sounds
└── package.json
```

---

## 🗄️ Database Schema

### **sessions** Table

```typescript
interface Session {
  id: string; // UUID
  startTime: number; // Unix timestamp
  endTime: number | null; // Unix timestamp
  duration: number; // Minutes
  sessionType: "timer" | "stopwatch";
  treeId: string | null; // FK to trees
  category: string | null; // "Work", "Study", etc.
  completed: boolean;
  paused: boolean;
  pausedDuration: number; // Total paused time in ms
  createdAt: number;
}
```

### **trees** Table

```typescript
interface Tree {
  id: string;
  name: string; // "Pine Tree", "Cherry Blossom"
  imageAsset: string; // Path to image
  unlockType: "duration" | "milestone" | "streak";
  unlockValue: number; // e.g., 60 (minutes) or 10 (sessions)
  rarity: "common" | "rare" | "epic" | "legendary";
  description: string;
}
```

### **user_trees** Table (earned trees)

```typescript
interface UserTree {
  id: string;
  treeId: string; // FK to trees
  sessionId: string; // FK to sessions
  earnedAt: number; // Unix timestamp
}
```

### **daily_stats** Table

```typescript
interface DailyStats {
  id: string;
  date: string; // YYYY-MM-DD
  totalFocusTime: number; // Minutes
  sessionsCount: number;
  currentStreak: number;
  longestStreak: number;
}
```

### **user_settings** Table

```typescript
interface UserSettings {
  id: string;
  defaultDuration: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  notificationsEnabled: boolean;
  theme: "light" | "dark" | "auto";
}
```

---

## 🎯 PHASE 1: MVP Features

### 1️⃣ HOME SCREEN / FOCUS SESSION

#### Timer Mode

- ✨ Clean, minimal interface with large circular timer
- ⚙️ Duration presets: 15, 25, 30, 45, 60, 90 mins + custom input
- 🌳 "Plant Tree" button with haptic feedback
- 📊 Animated circular progress bar
- 🎬 Tree growth animation during session (Lottie)
- ⏯️ Pause/Resume with smooth transitions
- 🔔 Background notifications
- 🎵 Optional ambient sounds (toggleable)

**Micro-animations:**

- Button press scale + haptic
- Timer start: scale in + fade in
- Pause: gentle bounce
- Resume: pulse effect
- Complete: confetti + tree celebration

#### Stopwatch Mode

- 🕐 Simple start/stop interface
- 🏷️ Session labeling ("Study", "Work", "Reading")
- 🌳 Tree rewards based on duration
- 📝 Manual time tracking

---

### 2️⃣ FOREST VIEW (Collection)

- 🌲 Grid/masonry layout of earned trees
- 🎨 Visual variety: 10-15 tree types
- 📋 Tree detail modal:
  - Date/time earned
  - Session duration
  - Activity label
- 🔍 Filter by: date, type, duration
- 📊 Total tree count badge
- ✨ Scroll animations (parallax, fade-in)

**Micro-animations:**

- Tree cards: stagger fade-in on mount
- Tap: scale down → open modal
- Modal: slide up with backdrop fade

---

### 3️⃣ STATS & ANALYTICS PAGE

#### Overview Dashboard

- 📈 Total focus time (all-time)
- 🔥 Current streak (consecutive days)
- 🏆 Longest streak
- ✅ Total sessions completed
- ⏱️ Average session length

#### Time Breakdown

- 📊 Daily: Bar chart (last 7/14/30 days)
- 📅 Weekly: Total hours per week
- 🗓️ Monthly: GitHub-style heatmap
- 🕐 Hourly distribution: Productivity time-of-day graph

#### Category Analysis (if labeled)

- 🥧 Pie chart: time distribution by category
- 📈 Trend lines per category

#### Session Insights

- 📅 Most productive day of week
- 🕐 Most productive time of day
- ⏱️ Average focus duration
- ✅ Completion rate (finished vs abandoned)

#### Achievements/Milestones

- 🏅 Badges: 100 hours, 30-day streak, etc.
- 🎯 Progress toward next milestone

**Micro-animations:**

- Charts: animate in on mount
- Bars: grow from bottom
- Heatmap: cells fade in sequentially
- Stats counters: count-up animation

---

## 🎨 Design System (Based on Reference)

### Color Palette

```typescript
const colors = {
  primary: {
    main: "#7B68EE", // Purple
    light: "#9B88FF",
    dark: "#5B48CE",
    gradient: ["#7B68EE", "#9B88FF"],
  },
  secondary: {
    main: "#FFD166", // Yellow (accent)
    light: "#FFE599",
  },
  background: {
    primary: "#F5F7FA", // Light gray
    card: "#FFFFFF",
    purple: "#7B68EE",
  },
  text: {
    primary: "#2D3748",
    secondary: "#718096",
    inverse: "#FFFFFF",
  },
  success: "#48BB78",
  error: "#F56565",
  warning: "#ED8936",
};
```

### Typography

```typescript
const typography = {
  h1: { fontSize: 32, fontWeight: "700" },
  h2: { fontSize: 24, fontWeight: "700" },
  h3: { fontSize: 20, fontWeight: "600" },
  body: { fontSize: 16, fontWeight: "400" },
  caption: { fontSize: 14, fontWeight: "400" },
  timer: { fontSize: 64, fontWeight: "700" },
};
```

### Spacing

```typescript
const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};
```

### Border Radius

```typescript
const borderRadius = {
  sm: 8,
  md: 16,
  lg: 24,
  full: 9999,
};
```

---

## 📦 Dependencies to Install

```bash
# Core dependencies (already have reanimated, gesture-handler)
npx expo install expo-sqlite
npx expo install @react-native-async-storage/async-storage
npx expo install expo-notifications
npx expo install expo-task-manager
npx expo install expo-background-fetch

# Charts & Visualization
npm install victory-native
npx expo install react-native-svg

# Animations
npx expo install lottie-react-native

# Date utilities
npm install date-fns

# Optional: UI library
npm install react-native-paper
# OR
npm install native-base
```

---

## 🚀 Development Roadmap

### **Sprint 1 (Week 1-2): Core Timer**

- [ ] Setup project structure (`src/` folders)
- [ ] Create design system (colors, typography, spacing)
- [ ] Build CircularTimer component with animations
- [ ] Implement timer logic (useTimer hook)
- [ ] Start/Pause/Stop functionality
- [ ] Background service integration
- [ ] Local notifications setup
- [ ] Basic data model (SQLite schema)

**Deliverable:** Working timer that counts down and persists in background

---

### **Sprint 2 (Week 3): Stopwatch & Data Persistence**

- [ ] Implement stopwatch mode
- [ ] Database integration (SQLite setup)
- [ ] Session save functionality
- [ ] Tree reward logic (basic)
- [ ] Category/label input
- [ ] Session history view (basic list)

**Deliverable:** Timer saves sessions to database, basic tree rewarding

---

### **Sprint 3 (Week 4): Forest View**

- [ ] Create tree assets (10-15 illustrations)
- [ ] Build ForestGrid component
- [ ] Tree detail modal
- [ ] Filter/sort functionality
- [ ] Stagger animations on grid
- [ ] Tree unlocking system
- [ ] Rarity system implementation

**Deliverable:** Beautiful forest gallery showing earned trees

---

### **Sprint 4 (Week 5-6): Stats Page**

- [ ] Implement Victory Native charts
- [ ] Dashboard overview cards
- [ ] Daily/Weekly bar charts
- [ ] Calendar heatmap (GitHub-style)
- [ ] Hourly distribution graph
- [ ] Category pie chart
- [ ] Streak calculation logic
- [ ] Insights algorithms (most productive time, etc.)

**Deliverable:** Comprehensive analytics page with 5+ chart types

---

### **Sprint 5 (Week 7): Polish & Animations**

- [ ] Micro-animations on all interactions
- [ ] Haptic feedback integration
- [ ] Celebration animations (session complete)
- [ ] Tree growth Lottie animation
- [ ] Loading states & skeletons
- [ ] Error handling & edge cases
- [ ] Performance optimization
- [ ] Dark mode support

**Deliverable:** Polished, production-ready MVP

---

### **Sprint 6 (Week 8): Onboarding & Testing**

- [ ] Onboarding flow (3-4 screens)
- [ ] First-time user tutorial
- [ ] Settings screen
- [ ] About page
- [ ] Beta testing
- [ ] Bug fixes
- [ ] App store assets preparation

**Deliverable:** Ready for beta release

---

## 🎯 Post-MVP Features (v2.0+)

### Phase 2: Social & Cloud

- [ ] Cloud sync (Firebase/Supabase)
- [ ] User accounts
- [ ] Compare forests with friends
- [ ] Leaderboards
- [ ] Share achievements

### Phase 3: Advanced Features

- [ ] Widgets (home screen timer)
- [ ] Customizable ambient sounds
- [ ] Pomodoro mode (work + break cycles)
- [ ] Break reminders
- [ ] Daily goals
- [ ] App blocking (like Forest)
- [ ] Export stats (PDF/CSV)

### Phase 4: Customization

- [ ] Forest themes (desert, jungle, arctic, ocean)
- [ ] Custom tree creation
- [ ] Multiple forest slots
- [ ] Seasonal events
- [ ] Achievement system expansion

---

## 📊 Success Metrics

### User Engagement

- **DAU (Daily Active Users)**
- **Session completion rate** (target: >80%)
- **Average sessions per user per day** (target: 3+)
- **Average session length** (target: 30+ mins)

### Retention

- **Day 1 retention** (target: 60%+)
- **Day 7 retention** (target: 40%+)
- **Day 30 retention** (target: 25%+)

### Quality

- **App rating** (target: 4.5+ stars)
- **Crash-free rate** (target: 99.5%+)
- **App launch time** (target: <2s)

---

## 🐛 Technical Considerations

### Performance

- [ ] Optimize re-renders with React.memo
- [ ] Use Reanimated for 60fps animations
- [ ] Lazy load charts & heavy components
- [ ] Database indexing for queries
- [ ] Image optimization (tree assets)

### Edge Cases

- [ ] Timer running when app is killed
- [ ] Session recovery on crash
- [ ] Timezone changes
- [ ] Date rollover at midnight
- [ ] Low battery mode impact

### Accessibility

- [ ] Screen reader support
- [ ] High contrast mode
- [ ] Adjustable text sizes
- [ ] Haptic alternatives for deaf users
- [ ] Color blind friendly charts

---

## 📱 Platform Requirements

### Android

- **Min SDK:** 23 (Android 6.0)
- **Target SDK:** 34 (Android 14)
- **Permissions:** Notifications, Vibration, (optional) Storage

### iOS (Future)

- **Min Version:** iOS 13.4+
- **Permissions:** Notifications, Haptics

---

## 🎨 Asset Checklist

### Graphics Needed

- [ ] App icon (1024x1024)
- [ ] Splash screen
- [ ] 10-15 tree illustrations (SVG/PNG)
- [ ] Achievement badges
- [ ] Empty states illustrations
- [ ] Onboarding graphics

### Animations Needed

- [ ] Tree growth (Lottie)
- [ ] Celebration confetti (Lottie)
- [ ] Loading spinner
- [ ] Success checkmark

### Audio (Optional)

- [ ] Ambient forest sounds
- [ ] Session complete chime
- [ ] Button tap sounds

---

## 📝 Notes & Decisions

### Key Decisions Made

1. ✅ **Tech Stack:** React Native + Expo + TypeScript
2. ✅ **Design:** Purple theme, micro-animation heavy
3. ✅ **Storage:** SQLite (local-first, cloud sync later)
4. ✅ **Charts:** Victory Native
5. ✅ **Animation:** Reanimated + Lottie

### Open Questions

- [ ] App name finalization
- [ ] Pause behavior: does it affect tree quality?
- [ ] Monetization strategy (ads vs premium vs one-time)
- [ ] Forest theme: realistic vs stylized trees?
- [ ] Break timer integration with focus sessions?

---

## 🔗 Resources

### Design Inspiration

- Pomótimer (attached screenshot)
- Forest app
- Tide app
- Fabulous app

### Documentation

- [Expo Docs](https://docs.expo.dev/)
- [Reanimated Docs](https://docs.swmansion.com/react-native-reanimated/)
- [Victory Native Docs](https://commerce.nearform.com/open-source/victory-native/)

---

**Last Updated:** January 31, 2026  
**Version:** 1.0  
**Status:** Planning → Development Ready 🚀
