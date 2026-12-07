# TaskFlow – Frontend Dashboard

A task management dashboard built with React, TypeScript, Tailwind CSS, Apollo Client, and GraphQL.

This project supports task creation, editing, deletion, filtering, pagination, and switching between demo users.

## 1. Requirements

- Node.js compatible with the installed Vite version
- npm
- Git
- A running GraphQL backend

## 2. Installation

Clone the repository and open the project folder:

```bash
git clone <repository-url>
cd "Week 8/day-39"
```

Install dependencies from the lockfile:

```bash
npm ci
```

## 3. Running the Application

The frontend and backend run separately.

### Terminal 1 – Start GraphQL backend

```bash
node backend/server.js
```

Backend endpoint:

```text
http://localhost:4000/graphql
```

### Terminal 2 – Start frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, normally:

```text
http://localhost:5173
```

## 4. Production Build

Run TypeScript checking and create the production build:

```bash
npx tsc -b
npm run build
```

The production files are generated inside:

```text
dist/
```

Preview the production build:

```bash
npm run preview
```

Keep the GraphQL backend running while testing the production frontend.

## 5. Architecture

### Frontend

- React – component-based UI.
- TypeScript – type safety.
- Tailwind CSS – styling.
- React Router – browser routing context and URL search parameters.
- Apollo Client – GraphQL queries, mutations, and cache management.

### Important files

| File | Responsibility |
|---|---|
| `src/App.tsx` | Main dashboard |
| `src/main.tsx` | React entry point and providers |
| `src/apollo/client.ts` | Apollo Client configuration and demo user switching |
| `src/components/TaskList.tsx` | Task display, filters, and pagination |
| `src/components/TaskForm.tsx` | Task creation and editing |
| `src/components/UserSwitcher.tsx` | Demo user switching |
| `src/graphql/taskQueries.ts` | GraphQL query definitions |
| `src/graphql/taskMutations.ts` | GraphQL mutation definitions |
| `src/types/task.ts` | Task-related TypeScript types |
| `backend/server.js` | GraphQL Yoga backend |

## 6. GraphQL Integration

The frontend communicates with the backend using Apollo Client.

Configured endpoint:

```text
http://localhost:4000/graphql
```

Every request includes the demo identity header:

```text
x-user-id
```

Supported operations:

- Fetch tasks
- Create tasks
- Update tasks
- Delete tasks

Task filtering and pagination use GraphQL query variables.

The URL stores the selected page, page size, status, and priority filters so they can survive browser refreshes and be shared through a URL.

## 7. Session and Cache Handling

The project provides demo user switching.

When the user changes:

1