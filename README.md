# Breast & Biomarker Master

A comprehensive, mobile-first educational platform for breast pathology and biomarker interpretation, designed for pathology residents and fellows.

## Overview

Breast & Biomarker Master is an **offline-ready, dark-mode-first** progressive web application that provides structured, pattern-based learning for breast pathology. The app covers the full spectrum from benign lesions through atypical lesions to in situ and invasive carcinomas, integrated with biomarker interpretation.

## Key Features

### Educational Content
- **12 Comprehensive Modules** covering all aspects of breast pathology
  - Normal Anatomy & Histology
  - Benign Breast Lesions
  - Atypical Lesions (ADH, ALH, LCIS)
  - In Situ Carcinoma (DCIS patterns and grading)
  - Invasive Carcinomas (ductal, lobular, special types)
  - Biomarkers (ER/PR, HER2, E-cadherin, Ki-67)
  - Calcifications
  - Margins & Gross Examination
  - IHC & Molecular
  - Diagnostic Pitfalls
  - Integrated Cases
  - Session-based Assessment

### Interactive Features
- **Interactive Biomarker Scoring**: Practice HER2 scoring with immediate feedback
- **Synthetic Case Studies**: 6+ integrated cases combining morphology and biomarkers
- **Session-Only Assessment**: 12-question quiz with explanations (no data tracking)
- **Dark/Light Mode**: Comfortable viewing for extended study sessions

### Technical Highlights
- **Progressive Web App (PWA)**: Install on any device, works offline
- **Mobile-First Design**: Optimized for learning on any screen size
- **No Data Tracking**: Session-only state, no user data collected
- **Fast & Responsive**: Built with modern web technologies

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Custom shadcn/ui components
- **State Management**: Zustand (session-only)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **PWA**: vite-plugin-pwa with Workbox

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will start at `http://localhost:5173`

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/           # Base UI components (Button, Card, etc.)
│   └── Layout.tsx    # Main layout with navigation
├── data/             # Static data (modules, cases)
├── lib/              # Utility functions
├── pages/            # Page components
│   ├── modules/      # Educational module pages
│   ├── Assessment.tsx
│   ├── Home.tsx
│   └── Settings.tsx
├── store/            # Zustand state management
│   ├── useThemeStore.ts
│   └── useAssessmentStore.ts
├── types/            # TypeScript type definitions
├── App.tsx           # Root component with routing
├── main.tsx          # Application entry point
└── index.css         # Global styles and Tailwind
```

## Educational Philosophy

This app is designed with the following principles:

1. **Pattern Recognition**: Emphasis on architectural and cytologic patterns
2. **Systematic Approach**: Structured frameworks for diagnosis
3. **Integration**: Combining morphology with biomarker interpretation
4. **Pitfall Awareness**: Highlighting common diagnostic errors
5. **Active Learning**: Interactive cases and assessments

## Important Disclaimers

⚠️ **EDUCATIONAL USE ONLY**

- All content is **synthetic and conceptual**
- **NOT for clinical diagnosis** or patient care decisions
- **NOT for treatment planning** or guidance
- No real patient data or actual histologic images
- No replacement for formal pathology training

## Settings & Customization

Access the Settings page to:
- Toggle between **dark and light modes**
- Read detailed **about information**
- Review **disclaimers and limitations**

## Assessment System

The built-in assessment features:
- 12 multiple-choice questions covering all modules
- Immediate feedback with detailed explanations
- **Session-only scoring** (resets on page refresh)
- No data collection or user tracking
- Learn at your own pace with no time limits

## No Data Tracking

This application:
- Does **NOT collect** any user data
- Does **NOT track** progress or scores
- Does **NOT store** any information
- Uses **session-only** state that resets on refresh
- Contains **NO analytics** or tracking scripts

## Offline Support

As a Progressive Web App, Breast & Biomarker Master:
- Can be installed on mobile and desktop devices
- Works completely offline after first load
- Caches all educational content locally
- Updates automatically when online

## Browser Compatibility

Tested and optimized for:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for consistent styling
- Component-based architecture

## License

This educational platform is created for pathology education and training purposes.

## Acknowledgments

Content conceptually aligned with:
- WHO Classification of Breast Tumours
- CAP (College of American Pathologists) reporting templates
- Standard breast pathology references (Rosen, Schnitt - conceptual only)

## Version

**Version 1.0.0** - Initial Release

---

**Remember**: This is an educational tool. Always consult official guidelines, published literature, and expert supervision for actual patient care.
