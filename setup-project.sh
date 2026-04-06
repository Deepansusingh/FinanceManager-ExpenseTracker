#!/bin/bash

# Create directory structure
mkdir -p src/{screens,components,navigation,store/slices,services,types,utils,styles,hooks}
mkdir -p assets
mkdir -p .github/workflows

# Create all files with content
cat > package.json << 'EOF'
{
  "name": "finance-manager",
  "version": "1.0.0",
  "description": "Premium Fintech Expense Tracker",
  "main": "node_modules/expo/AppEntry.js",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "eject": "expo eject",
    "test": "jest",
    "test:watch": "jest --watch",
    "lint": "eslint . --ext .ts,.tsx",
    "format": "prettier --write \"**/*.{ts,tsx,json}\"",
    "eas-build": "eas build --platform android",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-native": "^0.73.0",
    "expo": "^50.0.0",
    "expo-blur": "^12.9.2",
    "expo-secure-store": "^12.8.1",
    "expo-status-bar": "^1.11.1",
    "@react-navigation/native": "^6.1.10",
    "@react-navigation/bottom-tabs": "^6.5.11",
    "@react-navigation/stack": "^6.3.20",
    "react-native-safe-area-context": "^4.8.2",
    "react-native-screens": "^3.27.0",
    "react-native-gesture-handler": "^2.14.1",
    "@reduxjs/toolkit": "^1.9.7",
    "react-redux": "^8.1.3",
    "@react-native-community/masked-view": "^0.1.11",
    "victory-native": "^36.9.4",
    "react-native-svg": "^14.1.0",
    "lottie-react-native": "^6.4.0",
    "@react-native-async-storage/async-storage": "^1.21.0",
    "react-native-reanimated": "^3.6.0",
    "date-fns": "^2.33.0",
    "uuid": "^9.0.1",
    "lodash": "^4.17.21",
    "color": "^4.2.3"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-native": "^0.72.16",
    "@types/jest": "^29.5.8",
    "@types/lodash": "^4.14.202",
    "@types/node": "^20.10.6",
    "typescript": "^5.3.3",
    "@typescript-eslint/eslint-plugin": "^6.13.2",
    "@typescript-eslint/parser": "^6.13.2",
    "eslint": "^8.55.0",
    "eslint-config-prettier": "^9.1.0",
    "prettier": "^3.1.0",
    "jest": "^29.7.0",
    "@testing-library/react-native": "^12.4.0",
    "jest-mock-extended": "^3.0.5"
  }
}
EOF

echo "✅ Files created successfully!"
echo "Next steps:"
echo "1. npm install"
echo "2. npm start"