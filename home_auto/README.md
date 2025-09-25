# SmartHome Central Hub App

A cross-platform mobile application for controlling and monitoring smart home devices with an integrated network security module.

## Features

### Device Management
- Dashboard with device overview and quick actions
- Room-based device organization
- Detailed device control (lights, thermostats, locks, cameras, speakers)
- Add new devices functionality

### Security Module
- Network topology visualization
- Device vulnerability assessment
- Threat detection and alerts
- Security risk scoring

### Additional Features
- Dark/Light theme (auto-detect and manual toggle)
- User settings and preferences
- Responsive UI with NativeWind (TailwindCSS)
- FastAPI backend integration for device management and logging

## Tech Stack

### Frontend
- **Framework**: Expo SDK 50+
- **Language**: TypeScript
- **Styling**: NativeWind (TailwindCSS for React Native)
- **Navigation**: Expo Router (file-based routing)
- **State Management**: React Context
- **Icons**: Lucide React Native
- **Networking**: Axios for API calls

### Backend
- **Framework**: FastAPI
- **Language**: Python
- **Data Storage**: In-memory (can be extended to use a database)
- **API**: RESTful endpoints for device management and action logging

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator
- Python 3.7+ (for backend)
