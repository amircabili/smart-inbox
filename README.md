# Smart Inbox

> A modern, full-stack application for managing clinical prescription and lab requests with an intuitive inbox interface.

Smart Inbox is designed to help healthcare professionals efficiently manage patient requests. Whether you're handling prescription renewals, lab reports, or free-text messages, Smart Inbox provides a clean, organized interface to stay on top of your workflow.

---

## Table of Contents

- [What is Smart Inbox?](#what-is-smart-inbox)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [Usage Guide](#usage-guide)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Development](#development)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## What is Smart Inbox?

Smart Inbox is a full-stack TypeScript application built with **Angular 20** and **Node.js**. It provides a modern inbox interface where clinicians can:

- View and manage prescription requests, lab reports, and messages
- Search and filter requests by sender or type
- Mark items as read or unread
- Reply to renewal requests directly from the interface
- Bulk select, archive, and export requests
- Keep track of their workflow with persistent filters

The application follows modern web development best practices, using Angular Signals for reactive state management and a clean, type-safe backend API.

---

## Features

### Core Functionality

- **Inbox Interface**: Scrollable inbox with a fixed 409×524px viewport, perfect for managing requests at a glance
- **Smart Search**: Search requests by sender name or message content in real-time
- **Type Filtering**: Filter requests by type (Lab Report, Renewal, or Free Text)
- **Read/Unread Status**: Mark individual requests as read or unread with visual indicators
- **Bulk Operations**: Select multiple requests and perform batch actions
- **Archive Management**: Archive selected requests to keep your inbox clean
- **Export Functionality**: Export selected requests as JSON or CSV files
- **Reply System**: Reply to renewal requests through an intuitive modal dialog
- **Toast Notifications**: Get instant feedback for all actions
- **Persistent Filters**: Your search and filter preferences are saved automatically

### Technical Features

- **Modern Angular**: Built with Angular 20 using standalone components, signals, and modern control flow
- **Material Design**: Beautiful UI with Angular Material and Bootstrap 5
- **Type Safety**: Full TypeScript coverage with strict mode enabled
- **API Documentation**: Interactive Swagger/OpenAPI documentation
- **Comprehensive Testing**: Unit tests for both frontend and backend
- **Developer Tools**: ESLint, Prettier, and Husky pre-commit hooks

---

## Tech Stack

### Frontend
- **Framework**: Angular 20+ with standalone components
- **State Management**: Angular Signals (no external store library needed)
- **UI Libraries**: Angular Material 20, Bootstrap 5
- **Notifications**: ngx-toastr
- **Icons**: Font Awesome
- **Styling**: SCSS with BEM methodology

### Backend
- **Runtime**: Node.js with Express
- **Language**: TypeScript
- **Validation**: Zod for runtime type checking
- **Documentation**: Swagger/OpenAPI
- **Logging**: Pino for structured logging

### Development Tools
- **Testing**: Vitest (backend), Jasmine/Karma (frontend)
- **Linting**: ESLint with TypeScript support
- **Formatting**: Prettier
- **Git Hooks**: Husky for pre-commit checks
- **Build**: TypeScript compiler, Angular CLI

---

## Getting Started

### Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** >= 18.0.0 (LTS version recommended)
- **npm** >= 9.0.0 (comes with Node.js)

You can verify your installations by running:

```bash
node --version
npm --version
```

### Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <repository-url>
   cd mainapp
   ```

2. **Install dependencies**:

   You have two options:

   **Option A: Install all at once** (may cause memory issues on some systems)
   ```bash
   npm install
   ```

   **Option B: Install separately** (recommended to avoid memory issues)
   ```bash
   # Install backend dependencies
   cd fullstack/BE
   npm install
   
   # Install frontend dependencies
   cd ../FE
   npm install
   
   # Return to root
   cd ../..
   ```

   Or use the convenience script:
   ```bash
   npm run install:all
   ```

3. **Configure environment** (optional):

   The backend works with default settings, but you can customize them:
   ```bash
   cd fullstack/BE
   cp .env.example .env  # If .env.example exists
   # Edit .env with your preferred settings
   cd ../..
   ```

### Running the Application

Start both the backend and frontend servers simultaneously:

```bash
npm run dev
```

This command will:
- Start the backend server on **http://localhost:3000**
- Start the frontend development server on **http://localhost:4200**
- Open the frontend automatically in your browser

#### Access Points

Once running, you can access:

- **Frontend Application**: http://localhost:4200
- **Backend API**: http://localhost:3000
- **API Documentation (Swagger)**: http://localhost:3000/docs
- **Health Check**: http://localhost:3000/health

---

## Usage Guide

### Using the Inbox

1. **Viewing Requests**: The inbox displays all your prescription requests, lab reports, and messages in a scrollable list.

2. **Searching**: Use the search bar at the top to filter requests by sender name or message content. The search is case-insensitive and updates in real-time.

3. **Filtering by Type**: Use the filter dropdown to show only specific types of requests:
   - **All**: Shows all requests
   - **Lab Report**: Shows only lab reports
   - **Renewal**: Shows only renewal requests
   - **Free Text**: Shows only free text messages

4. **Marking as Read/Unread**: 
   - Click on any request to open the details dialog
   - Use the "Mark as Read" or "Mark as Unread" button to toggle the status
   - Unread requests appear with a bold sender name and highlighted background

5. **Replying to Requests**:
   - Open a renewal request by clicking on it
   - Type your reply in the text area
   - Click "Send Reply" to submit

6. **Bulk Selection**:
   - Check the boxes next to requests to select them
   - Use "Select All" to select all visible requests
   - Selected requests can be archived or exported

7. **Exporting Data**:
   - Select one or more requests
   - Click "Export Selected"
   - Choose JSON or CSV format
   - The file will download automatically

8. **Archiving**:
   - Select requests you want to archive
   - Click "Archive Selected"
   - Archived requests are removed from the main inbox view

### Keyboard Shortcuts

- **ESC**: Close any open dialog
- **Click outside dialog**: Close the dialog (backdrop click)

---

## Project Structure

```
mainapp/
├── fullstack/
│   ├── BE/                          # Backend application
│   │   ├── src/
│   │   │   ├── app.ts              # Express app configuration
│   │   │   ├── server.ts           # Server bootstrap
│   │   │   ├── config/             # Configuration files
│   │   │   │   ├── env.ts         # Environment variables
│   │   │   │   └── logger.ts      # Logging configuration
│   │   │   ├── common/             # Shared types and utilities
│   │   │   │   ├── types.ts       # TypeScript interfaces
│   │   │   │   └── errors.ts      # Error classes
│   │   │   ├── models/            # Data models
│   │   │   │   └── prescription-request.model.ts
│   │   │   ├── prescription-request/  # Request domain
│   │   │   │   ├── prescription-request.routes.ts
│   │   │   │   ├── prescription-request.controller.ts
│   │   │   │   ├── prescription-request.service.ts
│   │   │   │   └── *.schema.ts    # Zod validation schemas
│   │   │   ├── middleware/        # Express middleware
│   │   │   │   ├── errorHandler.ts
│   │   │   │   └── validate.ts
│   │   │   └── docs/              # API documentation
│   │   │       └── openapi.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── FE/                          # Frontend application
│       ├── src/
│       │   ├── app/
│       │   │   ├── app.component.ts
│       │   │   ├── app.routes.ts
│       │   │   ├── core/           # Core functionality
│       │   │   │   ├── services/
│       │   │   │   │   └── api/   # API service classes
│       │   │   │   ├── interceptors/  # HTTP interceptors
│       │   │   │   ├── models/    # TypeScript interfaces
│       │   │   │   └── utils/      # Utility functions
│       │   │   ├── features/
│       │   │   │   └── inbox/     # Inbox feature module
│       │   │   │       ├── components/  # UI components
│       │   │   │       ├── pages/       # Page components
│       │   │   │       └── inbox.store.ts  # State management
│       │   │   └── shared/        # Shared components and styles
│       │   │       ├── components/
│       │   │       ├── pipes/
│       │   │       └── styles/    # SCSS files
│       │   ├── assets/           # Static assets
│       │   ├── environments/     # Environment configs
│       │   ├── index.html
│       │   ├── main.ts           # Application bootstrap
│       │   └── styles.scss      # Global styles
│       ├── angular.json
│       ├── package.json
│       └── tsconfig.json
│
├── package.json                   # Root package.json
└── README.md                      # This file
```

### Key Directories Explained

**Backend (`fullstack/BE/`)**:
- `src/app.ts`: Main Express application setup with middleware and routes
- `src/server.ts`: Server entry point with graceful shutdown handling
- `src/prescription-request/`: Domain-specific code for handling requests
- `src/middleware/`: Reusable Express middleware (error handling, validation)
- `src/docs/`: OpenAPI/Swagger documentation generation

**Frontend (`fullstack/FE/`)**:
- `src/app/core/`: Shared services, models, and utilities used across the app
- `src/app/features/inbox/`: All inbox-related components and logic
- `src/app/shared/`: Reusable UI components and styling
- `inbox.store.ts`: Centralized state management using Angular Signals

---

## API Documentation

The backend provides a RESTful API with the following endpoints:

### Base URL
```
http://localhost:3000
```

### Endpoints

#### `GET /api/requests`
Fetch a paginated list of prescription requests.

**Query Parameters:**
- `page` (number, optional): Page number (default: 1)
- `pageSize` (number, optional): Items per page (default: 20, max: 100)

**Example Request:**
```bash
curl http://localhost:3000/api/requests?page=1&pageSize=20
```

**Example Response:**
```json
{
  "items": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "type": "renewal",
      "senderName": "Dr. Jane Smith",
      "timestampIso": "2024-01-15T14:30:00.000Z",
      "syncDuration": "1 min.",
      "message": "Patient requests prescription renewal",
      "isRead": false
    }
  ],
  "page": 1,
  "pageSize": 20,
  "total": 30
}
```

#### `POST /api/requests/reply`
Send a reply to a renewal request.

**Request Body:**
```json
{
  "requestId": "550e8400-e29b-41d4-a716-446655440000",
  "message": "Prescription renewed. Please pick up at pharmacy."
}
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/requests/reply \
  -H "Content-Type: application/json" \
  -d '{
    "requestId": "550e8400-e29b-41d4-a716-446655440000",
    "message": "Prescription renewed."
  }'
```

**Example Response:**
```json
{
  "success": true,
  "message": "Reply received successfully"
}
```

#### `GET /health`
Health check endpoint to verify the server is running.

**Example Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T14:30:00.000Z"
}
```

#### `GET /docs`
Interactive Swagger UI documentation. Visit this endpoint in your browser to explore the API interactively.

### Request Types

The `type` field in requests can be one of:
- `"labReport"`: Laboratory test results
- `"renewal"`: Prescription renewal requests
- `"freeText"`: General text messages

### Interactive API Documentation

For the best experience exploring the API, visit **http://localhost:3000/docs** in your browser. The Swagger UI provides:
- Interactive endpoint testing
- Request/response schemas
- Example payloads
- Try-it-out functionality

---

## Development

### Running in Development Mode

The development setup uses hot-reload for both frontend and backend:

```bash
npm run dev
```

This runs:
- **Backend**: TypeScript compilation with `ts-node-dev` (auto-restarts on file changes)
- **Frontend**: Angular development server with live reload

### Available Scripts

#### Root Level (Monorepo)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both frontend and backend in development mode |
| `npm run build` | Build both applications for production |
| `npm run test` | Run all tests (frontend and backend) |
| `npm run lint` | Lint both frontend and backend code |
| `npm run format` | Format all code with Prettier |
| `npm run install:all` | Install dependencies for both packages |

#### Backend Only

Navigate to `fullstack/BE/`:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run start` | Start production server (requires build first) |
| `npm run test` | Run Vitest test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type check without emitting files |

#### Frontend Only

Navigate to `fullstack/FE/`:

| Command | Description |
|---------|-------------|
| `npm start` | Start Angular development server |
| `npm run build` | Build for production |
| `npm test` | Run unit tests with Karma/Jasmine |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run typecheck` | Type check the project |

### Code Quality

The project uses several tools to maintain code quality:

- **ESLint**: Catches bugs and enforces coding standards
- **Prettier**: Ensures consistent code formatting
- **Husky**: Runs pre-commit hooks to check code before commits
- **TypeScript**: Provides type safety at compile time

Before committing, make sure:
```bash
npm run lint    # No linting errors
npm run format  # Code is properly formatted
npm test        # All tests pass
```

### Angular 20 Features Implemented

This project fully implements Angular 20 features:

**Standalone Components**
- All components use `standalone: true` (no NgModules)
- Files: `inbox-item.component.ts`, `inbox-panel.component.ts`, `inbox-item-dialog.component.ts`, `inbox-page.component.ts`, `empty-state.component.ts`

**Modern Bootstrap API**
- `bootstrapApplication()` with functional providers
- `provideRouter()`, `provideHttpClient()`, `provideAnimations()`
- File: `main.ts`

**Control Flow Syntax**
- `@if` / `@else if` / `@else` for conditional rendering
- `@for` with `track` for list rendering
- `@switch` / `@case` / `@default` for type switching
- `@empty` block for empty list states
- Files: `inbox-panel.component.html`, `inbox-item-dialog.component.html`

**Signals API**
- `signal<T>()` for reactive state
- `computed()` for derived state
- `effect()` for side effects (localStorage sync)
- `input()` and `output()` for component communication
- `model()` for two-way binding
- Files: `inbox.store.ts`, `inbox-item.component.ts`, `inbox-panel.component.ts`

**Typed Forms**
- `FormControl<string>` with strict typing
- `nonNullable: true` for required fields
- Type-safe validators
- File: `inbox-item-dialog.component.ts`

**Lazy Loading**
- `loadComponent()` for route-based lazy loading
- File: `app.routes.ts`

**Material 20 Theming**
- `mat.define-theme()` with Material 3 API
- `mat.all-component-themes()` for component theming
- File: `styles.scss`

**Modern Dependency Injection**
- `inject()` function throughout
- `@Injectable({ providedIn: 'root' })` for services
- Files: All service and component files

**OnPush Change Detection**
- All components use `ChangeDetectionStrategy.OnPush`
- Files: All component files

**Modern Sass Module System**
- `@use` instead of deprecated `@import`
- `@forward` for re-exports
- Files: All SCSS files

### Architecture Decisions

**Why Angular Signals instead of NgRx?**
- Simpler API with less boilerplate
- Built into Angular (no external dependency)
- Sufficient for this application's state management needs
- Better performance with fine-grained reactivity

**Why Zod for validation?**
- TypeScript-first validation
- Runtime type checking
- Automatic type inference
- Great developer experience

**Why standalone components?**
- Modern Angular best practice
- Better tree-shaking
- Simpler dependency management
- Future-proof architecture

---

## Testing

### Running Tests

**Run all tests:**
```bash
npm test
```

**Run backend tests only:**
```bash
cd fullstack/BE
npm test
```

**Run frontend tests only:**
```bash
cd fullstack/FE
npm test
```

**Run tests in watch mode (backend):**
```bash
cd fullstack/BE
npm run test:watch
```

### Test Coverage

- **Backend**: Unit tests for services, controllers, and validation using Vitest
- **Frontend**: Component tests, store tests, and utility function tests using Jasmine/Karma

### Writing Tests

**Backend Example:**
```typescript
import { describe, it, expect } from 'vitest';

describe('PrescriptionRequestService', () => {
  it('should return paginated requests', () => {
    // Test implementation
  });
});
```

**Frontend Example:**
```typescript
import { TestBed } from '@angular/core/testing';

describe('InboxStore', () => {
  it('should filter requests by search term', () => {
    // Test implementation
  });
});
```

---

## Troubleshooting

### Common Issues

#### "JavaScript heap out of memory" Error

If you encounter memory issues during installation:

1. **Increase Node.js memory limit:**
   ```bash
   set NODE_OPTIONS=--max-old-space-size=4096  # Windows
   export NODE_OPTIONS=--max-old-space-size=4096  # Linux/Mac
   npm install
   ```

2. **Install packages separately:**
   ```bash
   cd fullstack/BE && npm install
   cd ../FE && npm install
   ```

3. **Clear npm cache:**
   ```bash
   npm cache clean --force
   ```

#### Port Already in Use

If port 3000 or 4200 is already in use:

**Backend (port 3000):**
- Find and stop the process using the port
- Or modify `fullstack/BE/src/config/env.ts` to use a different port

**Frontend (port 4200):**
- Find and stop the process using the port
- Or run: `ng serve --port 4201` (or any other available port)

#### "Cannot find module" Errors

If you see module resolution errors:

1. **Ensure dependencies are installed:**
   ```bash
   npm run install:all
   ```

2. **Clear node_modules and reinstall:**
   ```bash
   rm -rf node_modules fullstack/BE/node_modules fullstack/FE/node_modules
   npm run install:all
   ```

#### TypeScript Errors

If you see TypeScript compilation errors:

1. **Check TypeScript version compatibility:**
   ```bash
   npm list typescript
   ```

2. **Run type checking:**
   ```bash
   cd fullstack/BE && npm run typecheck
   cd ../FE && npm run typecheck
   ```

#### Build Failures

If the build fails:

1. **Clear build artifacts:**
   ```bash
   cd fullstack/BE && rm -rf dist
   cd ../FE && rm -rf dist
   ```

2. **Rebuild:**
   ```bash
   npm run build
   ```

### Getting Help

If you encounter issues not covered here:

1. Check the browser console for frontend errors
2. Check the terminal output for backend errors
3. Review the API documentation at http://localhost:3000/docs
4. Ensure all dependencies are up to date

---

## Contributing

We welcome contributions! Here's how you can help:

### Getting Started

1. **Fork the repository** and clone your fork
2. **Create a branch** for your feature or bugfix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes** following the code style guidelines
4. **Test your changes**:
   ```bash
   npm run lint
   npm test
   ```
5. **Commit your changes** with clear, descriptive messages
6. **Push to your fork** and create a Pull Request

### Code Style Guidelines

- Follow the existing code style
- Use TypeScript strict mode
- Write meaningful variable and function names
- Add comments for complex logic
- Write tests for new features
- Update documentation as needed

### Commit Message Format

Use clear, descriptive commit messages:

```
feat: Add bulk export functionality
fix: Resolve search filter persistence issue
docs: Update API documentation
refactor: Simplify inbox store logic
```

### Pull Request Process

1. Ensure all tests pass
2. Ensure linting passes
3. Update documentation if needed
4. Request review from maintainers
5. Address any feedback

---
 
## Future Enhancements

We're always looking to improve Smart Inbox. Here are some features we're considering:

- **Database Integration**: Replace dummy data with a real database (PostgreSQL, MongoDB, etc.)
- **Authentication**: JWT-based authentication and authorization
- **Real-time Updates**: WebSocket or Server-Sent Events for live updates
- **Advanced Filtering**: Date range filters, sender filters, and more
- **Full-text Search**: Search within message content with better indexing
- **Pagination UI**: Visual pagination controls for better navigation
- **Virtual Scrolling**: Handle large lists more efficiently
- **Dark Mode**: Theme switching for better user experience
- **Internationalization**: Multi-language support (i18n)
- **E2E Testing**: End-to-end tests with Cypress or Playwright
- **Mobile Responsive**: Optimize for mobile and tablet devices

Have an idea? We'd love to hear it! Open an issue or submit a pull request.

---

## Support

For questions, issues, or suggestions:

- Open an issue on GitHub
- Check the API documentation at http://localhost:3000/docs
- Review the code comments and inline documentation

---

**Built with Angular 20 and Node.js**
