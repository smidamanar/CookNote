# CookNote

**CookNote** is a mobile cooking application developed with React Native CLI and TypeScript. It allows users to discover recipes, manage their personal recipes, organize shopping lists, and keep a cooking journal.

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Requirements](#requirements)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Building the APK](#building-the-apk)
- [Project Structure](#project-structure)
- [Development and Quality Checks](#development-and-quality-checks)
- [Author](#author)

## Project Overview

CookNote is designed to make everyday cooking easier by bringing recipes, shopping organization, and cooking memories together in one application.

The application uses local data storage and does not require a remote backend or an internet connection for its core features.

## Features

### 1. Authentication and Profile
- User registration and login.
- User-specific application data.
- Profile management.
- Theme customization with persistence.
- Development setting to simulate request errors.

### 2. Recipe Discovery
- Discover recipes and a daily recipe suggestion.
- Browse recipes by category.
- Search recipes.
- View recipe details.
- Adjust ingredient quantities according to the number of servings.
- Add or remove recipes from favorites.

### 3. Personal Recipes
- Create personal recipes.
- Edit and delete recipes.
- Add ingredients and preparation steps.
- Capture a photo using the camera.
- Select a photo from the gallery.
- Save recipe photos locally.

### 4. Shopping List
- Add recipe ingredients to the shopping list.
- Organize shopping items.
- Mark items as completed.
- Delete individual items.
- Clear completed items.

### 5. Cooking Journal
- Create personal cooking entries.
- Add photos using the camera or gallery.
- Add comments, dates, and ratings.
- Associate an entry with a recipe.
- Scan a recipe QR code when creating an entry.

### 6. Native Features
- Camera integration.
- Gallery image selection.
- QR code scanning.
- QR code display.
- Persistent local photo storage.
- Application icon and splash screen.

## Technologies

| Category | Technologies |
|---|---|
| Mobile framework | React Native CLI |
| Language | TypeScript |
| State management | Zustand |
| Local persistence | MMKV |
| Navigation | React Navigation |
| Camera | VisionCamera |
| Image selection | React Native Image Picker |
| File management | React Native Blob Util |
| Development tools | Node.js, npm, Android Studio, Gradle |

## Architecture

The application follows a modular architecture with separation between screens, reusable components, navigation, state management, repositories, and services.

- **Screens:** Application screens and user interfaces.
- **Components:** Reusable UI elements organized into smaller components.
- **Navigation:** Application routes and navigation flows.
- **Store:** Zustand stores for application state.
- **Repositories:** Data access and recipe-related operations.
- **Services:** Native features and reusable application services.
- **Hooks:** Reusable React hooks.
- **Theme:** Application colors, styles, and theme management.
- **Utils:** Validation and helper functions.

## Requirements

Before installing the application, make sure you have:

- Node.js and npm.
- React Native development environment.
- Android Studio.
- Android SDK and platform tools.
- A physical Android device or Android emulator.
- Java Development Kit compatible with the project's Gradle configuration.

## Installation

Clone the repository:

```bash
git clone https://github.com/smidamanar/CookNote.git
```

Open the project directory:

```bash
cd CookNote
```

Install dependencies:

```bash
npm install
```

For Android, make sure the Android SDK is installed and configured correctly.

## Running the Application

Start Metro:

```bash
npm start
```

In another terminal, launch the Android application:

```bash
npm run android
```

Alternatively, use the React Native CLI directly:

```bash
npx react-native run-android
```

Make sure an Android emulator is running or a physical device is connected with USB debugging enabled.

## Building the APK

To generate a release APK, run:

```bash
cd android
.\gradlew assembleRelease
```

The generated APK is located at:

```text
android/app/build/outputs/apk/release/app-release.apk
```

For a debug APK, run:

```bash
.\gradlew assembleDebug
```

The debug APK is located at:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## Project Structure

```text
CookNote/
├── android/
├── assets/
│   └── images/
├── src/
│   ├── components/
│   │   ├── atoms/
│   │   ├── molecules/
│   │   └── templates/
│   ├── hooks/
│   ├── navigation/
│   ├── repositories/
│   ├── screens/
│   ├── services/
│   ├── store/
│   ├── theme/
│   └── utils/
├── App.tsx
├── index.js
├── package.json
├── tsconfig.json
└── README.md
```

## Development and Quality Checks

Check TypeScript types:

```bash
npx tsc --noEmit
```

Run ESLint:

```bash
npm run lint
```

These checks help detect TypeScript errors and code quality issues during development.

## Author

**Manar Smida**

CookNote — React Native Mobile Application.




## Application Screenshots

### Discover
![Home screen](docs/screenshots/home.jpg)

### Recipe Details
![Recipe details](docs/screenshots/recipe-details.jpg)

### My Recipes
![My recipes](docs/screenshots/my-recipes.jpg)

### Shopping List
![Shopping list](docs/screenshots/shopping-list.jpg)

### Cooking Journal
![Cooking journal](docs/screenshots/journal.jpg)
![Cooking journal - second view](docs/screenshots/journal2.jpg)

### Profile
![Profile](docs/screenshots/profile.jpg)
