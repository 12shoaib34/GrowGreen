# GrowGreen Development Phases

## Phase 1: Foundation
- Create Expo React Native app with TypeScript.
- Add scalable feature-based folder structure.
- Add navigation, storage, notifications, theme, and date utility foundations.
- Add blank plant information JSON files.

## Phase 2: Design System
- Build reusable premium UI components:
  - Buttons
  - Inputs
  - Cards
  - Search Bar
  - Reminder Card
  - Plant Card
  - Icon Button
  - Header
  - Badges
  - Chips
  - Sections
- Use rounded design language, subtle borders, soft colors, and minimal shadows.

## Phase 3: Theme System
- Create one separate file per theme.
- Add light and dark mode for every theme.
- Initial themes:
  - Summer
  - Monsoon
  - Winter
  - Spring
  - Autumn
  - Forest
  - Ancient
  - Olive
  - Sand
  - Emerald
  - Midnight

## Phase 4: Home Screen
- Show total plants count.
- Show important reminders.
- Show active compost tea status.
- Show pending weekly and monthly checklist items.

## Phase 5: Plants Feature
- Add plants list screen.
- Add dedicated Add Plant screen.
- Add plant details screen.
- Support plant name, added/purchase date, and optional image.
- Automatically calculate plant age.

## Phase 6: Compost Tea Tracker
- Add tea list screen.
- Add dedicated Add Tea screen.
- Track tea name, start date/time, and duration in hours.
- Notify 30 minutes before tea is ready.
- Repeat overdue notification until tea is marked complete.
- Make repeat interval configurable from Settings.

## Phase 7: Monthly and Weekly Checklist System
- Build generic reusable reminder/checklist engine.
- Auto-generate monthly checklist.
- Add configurable month-start reminder.
- Unlock Seaweed Spray 3 days after month start.
- Add weekly Neem Oil Spray recurring checklist/reminder.
- Reset monthly and weekly checklist periods automatically.

## Phase 8: Plant Information Screen
- Read static plant information from JSON files.
- No admin panel and no form.
- Initial blank JSON files:
  - `assets/data/plants/guava.json`
  - `assets/data/plants/lemon.json`
  - `assets/data/plants/strawberry.json`
  - `assets/data/plants/fig.json`

## Phase 9: Settings Screen
- Theme selection.
- Light/dark mode selection.
- Compost tea repeat notification interval.
- Month-start reminder days-before setting.
- Month-start reminder notification time.
- Notification permission/status display.

## Strict Rules
- App must work completely offline.
- No backend, cloud database, Firebase, OneSignal, API keys, or external notification service.
- Forms must always use dedicated screens.
- No forms in modals, popups, or bottom sheets.
- Bottom sheets are allowed only for small non-form actions/options.
- Keyboard handling must work correctly on Android and iOS.
- Code must stay modular, maintainable, reusable, and future-proof.
