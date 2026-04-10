<div align="center">
  <h1>🛠️ FaultLog App</h1>
  <p><strong>A modern, cross-platform issue and fault logging application built with React Native.</strong></p>
  
  [![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
  [![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
</div>

<br />

## 📖 About The Project

The **FaultLog App** is an intuitive tracking solution engineered to help teams or individuals report, manage, and monitor system faults, mechanical issues, and general bugs efficiently. Created to unify fault tracking on the go, it works natively on both iOS and Android while also supporting fluid web deployment. 

Whether it's a critical machine failure or a low-priority UI layout glitch, the platform provides an airtight, completely off-grid native local storage engine (via SQLite) with transparent fallbacks for web browsers.

## ✨ Key Features

- 🔐 **Secure Authentication Module:** Standalone local registration and sign-in layer to keep fault submissions authorized.
- 📊 **Quick-View Dashboard:** Immediate operational overview of your system's current health and high-priority unaddressed faults.
- 🗂️ **Categorization & Triage:** Powerful fault logging capabilities supporting custom titles, detailed descriptions, priority markers (High, Medium, Low), and status tracking (Solved, Unsolved).
- 💾 **Hybrid Persistence Engine:** Operates offline securely using `expo-sqlite` on native platforms, and gracefully transitions to isolated `localStorage` in browser environments.
- 📱 **Cross-Platform:** Write once, run everywhere. Identical layout capabilities targeting Web, iOS, and Android seamlessly.

---

## 🚀 Getting Started

### Prerequisites
Before running the application, ensure that you have Node.js and a compatible package manager installed on your system.
* [Node.js (LTS Version)](https://nodejs.org/)
* Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rawanmohd2000-web/FaultLogApp.git
   ```

2. **Navigate to the working directory**
   ```bash
   cd FaultLogApp
   cd fault_logging_rn
   ```

3. **Install NPM modules**
   ```bash
   npm install
   ```

4. **Launch the Expo Development Server**
   ```bash
   npx expo start
   ```

> [!TIP]
> **Expo Keyboard Shortcuts:** Once the server is running, press `w` to open the Web App, `a` to route to an Android Emulator, or `i` to launch via an iOS Simulator directly from the terminal console! 

---

## 🏗️ Architecture
For an in-depth dive into the technical design, project structure, schemas, and data flow of FaultLog App, please refer to the dedicated [ARCHITECTURE.md](./ARCHITECTURE.md) provided in this repository.

## 📝 License
Distributed under the MIT License. See `LICENSE` for more information.
