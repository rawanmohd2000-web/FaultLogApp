# 🏛️ System Architecture

This document serves to explain the foundational architecture, design patterns, and structural composition of the FaultLog Application.

## 📊 High-Level Architecture Diagram

```mermaid
graph TD;
    UI[User Interface / Screens] --> Nav(React Navigation Wrapper)
    Nav --> Hooks[Component UI State]
    Hooks --> DB_Layer[Database Abstraction Layer db.ts]
    
    DB_Layer -->|If Native App IOS/Android| SQLite[(Expo SQLite DB)]
    DB_Layer -->|If Web App| LocalStore[(Browser LocalStorage)]
    
    SQLite --> FileSystem(Persists to Local Device Storage)
    LocalStore --> WindowContext(Persists to Browser Storage Area)
```

## 🛠️ Technology Stack
* **Framework:** React Native + Expo SDK 54+
* **Language:** TypeScript (`v5.x`) strictly enforcing prop-types and models.
* **Navigation Architecture:** 
  * `@react-navigation/native-stack` for authorized navigation.
  * Extensible design for potential bottom-tab integration.
* **Storage Solution:** 
  * `expo-sqlite` wrapper supporting execution of `.execAsync` and parameterized raw queries on mobile.
  * Wasm/LocalStorage polyfill mechanism for immediate Web support.
* **Animation & Visuals:** `@lottiefiles/dotlottie-react` and `expo-vector-icons`.

---

## 📂 Directory Structure

A clean, feature-driven folder hierarchy is implemented within the `src/` directory to maximize maintainability.

```text
src/
├── components/          # Sharable UI modules utilized across multiple screens
│   ├── CustomButton.tsx     # Standardized styled actionable buttons
│   ├── CustomInput.tsx      # Form inputs with generalized focus logic
│   ├── FaultCard.tsx        # Card renderer for mapping over fault arrays
│   ├── PrioritySelector.tsx # Toggle-group element for severity settings
│   ├── StatCard.tsx         # Dashboard summarized statistics visualizer
│   └── StatusSelector.tsx   # Radio element to swap Resolved/Unsolved states
│
├── database/            # The Persistence Engine Core
│   └── db.ts                # Responsible for schema generation and proxying all DB API calls
│
├── models/              # TypeScript typings
│   └── types.ts             # Contains User & Fault interface definitions globally
│
├── navigation/          # Routing State
│   └── AppNavigator.tsx     # The primary screen router handling logic flow between boundaries
│
├── screens/             # Concrete end-user pages
│   ├── AddEditFaultScreen.tsx   # Core Form to insert/update new issues
│   ├── DashboardScreen.tsx      # Visual statistics landing entry point 
│   ├── FaultListScreen.tsx      # Searchable, filterable list of all logged items
│   ├── LoginScreen.tsx          # End-User Auth Validation
│   └── SignupScreen.tsx         # End-User Auth Registration
│
└── theme/               # Centralized Application design system
    └── theme.ts             # Core token configs: Colors, Padding, Typographic sizing
```

## 🧠 Core Engineering Principles applied

### 1. Unified Database Abstraction
Because traditional SQLite modules do not function perfectly in unmodified web ecosystems, the persistence layer (`db.ts`) acts as a crucial proxy boundary. 
Whenever operations such as `insertFault()` or `getAllFaults()` are called across the app, `db.ts` detects the platform:
- `IS_WEB === true` ➡️ Bypasses SQLite imports and safely operates against parsed localStorage `JSON`.
- `IS_WEB === false` ➡️ Binds securely constructed parameterized variables securely into native `SQLite.runAsync()` queries protecting against SQL-Injection.

### 2. State Boundary Management
Rather than relying on Redux/Context for simple CRUD actions, screens utilize local `useState` combined with direct async calls to the `database` service layer. This keeps the application incredibly lightweight.

### 3. Separation of Concerns (SoC)
UI Components (how things look) are decoupled entirely from the data-layer (how things act). Screens act as controllers fetching data, mutating component state, and distributing those props blindly to pure components in `src/components`.
