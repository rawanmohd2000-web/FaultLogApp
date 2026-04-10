# System Architecture

## Overview
The *FaultLogApp* is a client-side application designed to log faults across different platforms (iOS, Android, and Web) using a single codebase. It relies on the React Native framework combined with Expo.

## Technical Stack
- **Framework**: React Native with Expo SDK.
- **Language**: TypeScript (`.tsx` / `.ts`) for type safety.
- **Navigation**: React Navigation (`@react-navigation/native-stack` and `@react-navigation/bottom-tabs`).
- **Database**: `expo-sqlite` (for Native Platforms) and Polyfilled `localStorage` (for Web Platform).
- **Styling**: React Native StyleSheet API with a centralized Theme config (`src/theme`).

## Directory Structure
The core application code is located in the `src/` directory with the following structure:

- `src/components/`: Reusable UI elements (e.g., fault cards, custom buttons).
- `src/database/`: Contains `db.ts` which manages the abstraction layer for database operations (SQLite vs Web fallback).
- `src/models/`: TypeScript interfaces and type definitions (e.g., `User`, `Fault`).
- `src/navigation/`: Navigation coordinators bridging authentication state to authorized screens (`AppNavigator.tsx`).
- `src/screens/`: Independent user interface pages:
  - `LoginScreen` & `SignupScreen`: Authentication entry boundaries.
  - `DashboardScreen`: System metrics and high-level issue statuses.
  - `FaultListScreen`: View and filter lists of recorded faults.
  - `AddEditFaultScreen`: Data entry form for fault logging.
- `src/theme/`: Global style constants (colors, fonts, padding).

## Data Flow
1. **Authentication Flow:** Users register/login. The data query bypasses network calls, authenticating against the local DB state. Upon success, navigation redirects to the internal app features.
2. **Persistence Layer:** Database reads/writes are routed via helper functions in `db.ts`. This abstracts away the difference between mobile (`expo-sqlite`) and web storage (`localStorage`), delivering a unified CRUD API.
