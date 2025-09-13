# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**eWardrobe** is a Tauri-based desktop application for managing clothing pieces and outfit combinations. It uses React + TypeScript for the frontend and Rust for the backend.

## Key Architecture

- **Frontend**: React + TypeScript + Vite
- **Backend**: Tauri (Rust)
- **State Management**: React Context (`DBContext.tsx`)
- **Data Layer**: Local persistence using Tauri's store plugin and file system
- **Image Processing**: Background removal using `@imgly/background-removal`

### Core Data Models (domain.ts)

The app centers around these Zod-validated models:
- `ClothingPiece`: Individual clothing items with photos
- `Fit`: Collections of clothing pieces representing outfits
- `Wardrobe`: Contains all clothing pieces and fits
- `FitArrangement` & `FitPosition`: For visual outfit layouts

### Data Persistence

- **Store**: JSON data stored via Tauri store plugin (`storeManager.ts`)
- **Files**: Clothing photos saved to app data directory (`fileManager.ts`)
- **Database Layer**: Abstracted through `DB.ts` with async operations

## Development Commands

```bash
# Start development server (both frontend and Tauri)
pnpm dev

# Build the application
pnpm build

# Build Tauri app for production
pnpm tauri build

# Preview built frontend
pnpm preview
```

## Key Components

- **App.tsx**: Main application with clothing piece management
- **BackgroundRemover.tsx**: Photo upload and background removal workflow
- **DBContext.tsx**: Global state management for wardrobe data

## Dependencies

Uses pnpm for package management. Key dependencies:
- `@tauri-apps/api` and plugins for native functionality
- `@imgly/background-removal` for image processing
- `zod` for runtime type validation
- `onnxruntime-web` for ML model execution

## File Structure

- `src/`: React frontend code
- `src-tauri/`: Rust backend code
- `public/`: Static assets
- Tauri configuration in `src-tauri/tauri.conf.json`