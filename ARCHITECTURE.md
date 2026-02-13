# Nexus Platform Architecture Documentation

## Overview
Nexus is a React-based platform for investor-entrepreneur collaboration, built with TypeScript, Vite, and Tailwind CSS. The application facilitates connections between investors and entrepreneurs, enabling collaboration on deals, messaging, document sharing, and more.

## Technology Stack
- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom color palette
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **State Management**: React Context (AuthContext)
- **Additional Libraries**:
  - Axios for HTTP requests
  - Date-fns for date handling
  - React Dropzone for file uploads
  - React Hot Toast for notifications

## Project Structure

### Root Level
- `src/`: Main source code directory
- `public/`: Static assets (logo.svg)
- `package.json`: Dependencies and scripts
- `tailwind.config.js`: Tailwind CSS configuration with custom theme
- `vite.config.ts`: Vite build configuration
- `tsconfig.json`: TypeScript configuration

### Source Code Structure (`src/`)

#### Core Files
- `App.tsx`: Main application component with routing setup
- `main.tsx`: Application entry point
- `index.css`: Global styles and Tailwind imports
- `vite-env.d.ts`: Vite environment types

#### Components (`src/components/`)
Organized by feature and UI elements:

- **UI Components** (`ui/`): Reusable UI elements
  - `Avatar.tsx`: User avatar component
  - `Badge.tsx`: Status/label badges
  - `Button.tsx`: Custom button component
  - `Card.tsx`: Card layout components
  - `Input.tsx`: Form input component

- **Feature Components**:
  - `chat/`: Chat-related components (ChatMessage, ChatUserList)
  - `collaboration/`: Collaboration request components
  - `entrepreneur/`: Entrepreneur profile cards
  - `investor/`: Investor profile cards
  - `layout/`: Layout components (DashboardLayout, Navbar, Sidebar)

#### Pages (`src/pages/`)
Page components organized by feature:

- **Authentication** (`auth/`): Login, Register, Forgot Password, Reset Password
- **Dashboard** (`dashboard/`): Role-specific dashboards (Entrepreneur, Investor)
- **Profile** (`profile/`): User profile pages
- **Features**:
  - `investors/`: Investor listing and details
  - `entrepreneurs/`: Entrepreneur listing and details
  - `messages/`: Messaging interface
  - `notifications/`: Notification center
  - `documents/`: Document management
  - `settings/`: User settings
  - `help/`: Help and support
  - `deals/`: Deal management
  - `chat/`: Chat interface

#### Context (`src/context/`)
- `AuthContext.tsx`: Authentication state management

#### Data (`src/data/`)
Mock data for development:
- `users.ts`: User data (investors and entrepreneurs)
- `messages.ts`: Chat messages
- `collaborationRequests.ts`: Collaboration request data

#### Types (`src/types/`)
- `index.ts`: TypeScript type definitions for users, messages, etc.

## Architecture Patterns

### Component Organization
- **Atomic Design**: UI components are atomic (Button, Input) building up to molecules (Card) and organisms (Dashboard)
- **Feature-based**: Components grouped by business features (chat, investor, entrepreneur)
- **Separation of Concerns**: UI components separate from business logic

### State Management
- **Context API**: Used for global authentication state
- **Local State**: useState for component-specific state
- **Data Layer**: Mock data in separate files, easily replaceable with API calls

### Routing
- **Nested Routes**: Dashboard layout wraps feature pages
- **Role-based**: Different routes for investors vs entrepreneurs
- **Protected Routes**: Authentication required for most pages

## UI Theme
The application uses a consistent design system:

### Color Palette
- **Primary**: Blue tones (#3B82F6 to #172554)
- **Secondary**: Teal tones (#14B8A6 to #042F2E)
- **Accent**: Amber tones (#F59E0B to #451A03)
- **Semantic**: Success (green), Warning (amber), Error (red)

### Typography
- **Font Family**: Inter var (sans-serif)
- **Responsive**: Scales appropriately across devices

### Layout
- **Responsive Grid**: Uses Tailwind's responsive classes
- **Consistent Spacing**: Standardized padding and margins
- **Animations**: Fade-in and slide-in animations for smooth UX

## Development Workflow
1. **Local Development**: `npm run dev` starts Vite dev server
2. **Build**: `npm run build` creates production build
3. **Linting**: `npm run lint` runs ESLint
4. **Preview**: `npm run preview` previews production build

## Future Enhancements
Based on the internship milestones:
- Meeting scheduling calendar integration
- Video calling functionality
- Document processing chamber
- Payment system mockup
- Enhanced security features
- Role-based UI improvements
