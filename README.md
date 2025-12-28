# ShopApp

A modern React Native mobile application showcasing a premium shopping UI/UX. Built with TypeScript and NativeWind (Tailwind CSS), this is a **UI-only demonstration app** focused on delivering beautiful, performant interfaces without backend integration.

## Table of Contents
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
- [Architecture Overview](#architecture-overview)
  - [Tech Stack](#tech-stack)
  - [Project Structure](#project-structure)
  - [Key Features](#key-features)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Ensure you have the following installed on your development machine:
- **Node.js** (>= 20.x)
- **Watchman** (for macOS users)
- **React Native CLI** (optional, recommended for running commands directly)
- **JDK 17** (Recommended for React Native 0.73+)
- **Android Studio** (for Android development)
- **Xcode** (for iOS development - macOS only)
- **Ruby** (for CocoaPods)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd ShopApp
    ```

2.  **Install dependencies:**
    Using npm:
    ```bash
    npm install
    ```
    Or using Yarn:
    ```bash
    yarn install
    ```

3.  **Install iOS pods (macOS only):**
    ```bash
    cd ios
    pod install
    cd ..
    ```

### Running the App

1.  **Start the Metro Bundler:**
    ```bash
    npm start
    ```

2.  **Run on Android:**
    ```bash
    npm run android
    ```

3.  **Run on iOS:**
    ```bash
    npm run ios
    ```

## Architecture Overview

### Tech Stack

-   **Framework:** [React Native](https://reactnative.dev/) (v0.83.1)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **Styling:** [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
-   **Navigation:** [React Navigation](https://reactnavigation.org/) (Stack & Bottom Tabs)
-   **Animations:** [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
-   **Icons & SVGs:** `react-native-svg`, `react-native-svg-transformer`
-   **Gesture Handling:** `react-native-gesture-handler`

### Project Structure

The source code is located in the `src/` directory, following a feature-based and component-driven architecture:

-   `assets/`: Stores images, fonts, and other static assets.
-   `components/`: Reusable, presentational UI components (e.g., `ProductCard`, buttons).
-   `data/`: Static data files or mock data definitions.
-   `navigation/`: Navigation definitions (stacks, tabs, routing logic).
-   `screens/`: Container components representing entire screens (`HomeScreen`, `CartScreen`, `ProductDetailsScreen`).
-   `store/`: Redux store configuration, slices, and selectors for global state management.
-   `theme/`: Theme-related constants and configuration.
-   `types/`: Global TypeScript interfaces and type aliases.
-   `utils/`: Shared utility functions and helpers.

### Key Features

-   **UI-Focused:** Pure frontend demonstration showcasing modern mobile UI/UX patterns and interactions.
-   **Type Safety:** Comprehensive TypeScript usage for robust and error-resistant code.
-   **Modern Styling:** Utilizes NativeWind for utility-first styling, enabling rapid UI development.
-   **Smooth Animations:** Leverages Reanimated for performant, 60fps animations and gesture-based interactions.
-   **Component-Based Architecture:** Modular, reusable components for maintainable and scalable code.
