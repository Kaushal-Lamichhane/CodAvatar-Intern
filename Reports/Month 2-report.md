# Month 2 Internship Report
## Frontend Development Internship â€“ CodAvatar

| **Detail** | **Information** |
|---|---|
| Intern | Kaushal Lamichhane |
| Organization | CodAvatar |
| Internship Role | Frontend Developer Intern |
| Internship Month | Month 2 |
| Duration Covered | Weeks 5â€“8 (Days 21â€“40) |
| Main Project | TaskFlow â€“ Task Management Dashboard |
| Primary Technologies | React, TypeScript, Tailwind CSS, Apollo Client, GraphQL, Vite |

---

## 1. Executive Summary

During the second month of my Frontend Development Internship at CodAvatar, I focused on strengthening my React development skills and applying them to a practical task management application called **TaskFlow**.

The month involved working with React Hooks, application state management, routing, responsive UI development, testing, REST and GraphQL integration, Apollo Client, pagination, error handling, and production build verification.

Rather than focusing only on isolated exercises, I progressively developed and improved the TaskFlow dashboard. I also practiced debugging API failures, managing user sessions, handling cached data, and preparing the application for handover.

By the end of Month 2, I had completed the practical activities across Weeks 5â€“8 and prepared the final project documentation and verification reports.

---

## 2. Weekly Progress

### Week 5 â€“ React Hooks and State Management (Days 21â€“25)

**Objective:** Understand React Hooks and organize component logic effectively.

**Activities completed:**
- Practiced state management using `useState`.
- Implemented side effects and cleanup using `useEffect`.
- Learned React Context API for shared application state.
- Worked with `useReducer` for structured state updates.
- Practiced `useRef` and custom Hooks.
- Organized reusable component logic.

**Key learning outcomes:**
- Better understanding of React component lifecycle behavior.
- Improved ability to manage shared and local state.
- Understanding of reusable Hooks and component architecture.

### Week 6 â€“ Advanced React, Routing, Styling, and Testing (Days 26â€“30)

**Objective:** Improve application structure, performance, responsiveness, and reliability.

**Activities completed:**
- Practiced memoization using `useMemo`.
- Implemented URL-based state using React Router and search parameters.
- Developed responsive layouts using Tailwind CSS.
- Practiced error boundaries and React version compatibility.
- Configured testing tools using Vitest and Testing Library.
- Created and executed component-level tests.

**Key learning outcomes:**
- Understanding of performance optimization.
- Ability to maintain filter and pagination state through URLs.
- Improved responsive design and accessibility practices.
- Better understanding of automated frontend testing.

### Week 7 â€“ API Integration and Apollo Client (Days 31â€“35)

**Objective:** Understand backend integration and work with GraphQL APIs.

**Activities completed:**
- Practiced API loading, success, empty, and error states.
- Studied REST API integration and request handling.
- Wrote GraphQL queries and mutations.
- Practiced GraphQL variables and validation errors.
- Configured Apollo Client and InMemoryCache.
- Connected the frontend with a GraphQL backend.
- Explored caching behavior and network request policies.
- Implemented task mutation and session-management exercises.

**Key learning outcomes:**
- Understanding of frontend-backend communication.
- Ability to work with GraphQL queries and mutations.
- Understanding of Apollo Client caching.
- Improved debugging of API and network errors.

### Week 8 â€“ TaskFlow Capstone, Verification, and Handover (Days 36â€“40)

**Objective:** Complete and verify the TaskFlow dashboard and prepare it for handover.

**Activities completed:**
- Implemented pagination and URL-based filters.
- Worked with status and priority filtering.
- Improved validation and accessibility.
- Practiced responsive layout verification.
- Reviewed code quality and Git conflict handling.
- Performed clean dependency installation using `npm ci`.
- Verified TypeScript compilation and production builds.
- Tested direct URL access and page refresh behavior.
- Simulated GraphQL backend failures and recovery.
- Improved the status filter UI and keyboard focus visibility.
- Prepared final verification and practical handover documentation.

**Key learning outcomes:**
- Better understanding of application-level integration.
- Ability to identify and diagnose API failures.
- Improved confidence in testing and production verification.
- Experience preparing a frontend project for handover.

---

## 3. Major Practical Project â€“ TaskFlow

### Project Overview

TaskFlow is a task management dashboard developed using React, TypeScript, Tailwind CSS, Apollo Client, and GraphQL.

The project was used to apply the concepts learned throughout the internship in a practical frontend application.

### Main Features and Implementation

- Task listing and task management interface.
- Create, edit, delete, and update task operations.
- Task status and priority filtering.
- URL-based filters and pagination.
- Form validation and error handling.
- Loading, empty, success, and failure states.
- GraphQL integration through Apollo Client.
- Apollo cache management.
- Demo user switching and cache cleanup.
- Responsive interface and keyboard focus improvements.

### Technical Architecture

The frontend communicates with a GraphQL backend through Apollo Client. React manages the interface and component state, while URL search parameters preserve dashboard filters and pagination state.

The demo backend uses an in-memory data store and a demo user identifier sent through the `x-user-id` request header. This is a learning implementation rather than production authentication or persistent database storage.

---

## 4. Tools and Technologies Used

| Technology | Purpose |
|---|---|
| React | Building reusable UI components |
| TypeScript | Type safety and maintainable code |
| Tailwind CSS | Responsive UI styling |
| React Router | Routing and URL state |
| Apollo Client | GraphQL communication and caching |
| GraphQL | API queries and mutations |
| Vite | Development server and production builds |
| Vitest | Automated testing |
| Testing Library | Component and interaction testing |
| ESLint | Code quality checks |
| Git | Version control |
| GitHub | Repository and code submission |
| Node.js and npm | Development environment and package management |

---

## 5. Challenges and Resolutions

### 5.1 React State Management
**Challenge:** Managing state across components and keeping the interface synchronized.

**Resolution:** Practiced React Hooks, Context API, reducers, and URL-based state management.

### 5.2 API Integration
**Challenge:** Understanding GraphQL operations, variables, and API response errors.

**Resolution:** Practiced GraphQL queries and mutations and connected the frontend through Apollo Client.

### 5.3 Apollo Client Cache
**Challenge:** Preventing stale data from appearing after switching demo users or performing mutations.

**Resolution:** Practiced query refetching and cache cleanup using `client.clearStore()`.

### 5.4 Backend Failure Handling
**Challenge:** Understanding frontend behavior when the backend service becomes unavailable.

**Resolution:** Simulated backend downtime, identified the network error, restarted the service, and verified recovery.

### 5.5 Build and Verification
**Challenge:** Ensuring the project could be installed, checked, tested, and built consistently.

**Resolution:** Used clean dependency installation, TypeScript checks, automated tests, ESLint, and Vite production builds.

---

## 6. Evidence and Deliverables

The following deliverables were prepared during Month 2:

- React Hooks practice and component implementations.
- Responsive TaskFlow dashboard.
- GraphQL queries, mutations, and Apollo Client configuration.
- Task management and filtering functionality.
- Pagination and URL state implementation.
- Automated API integration tests.
- README and project setup documentation.
- Day 39 build and handover verification report.
- Day 40 supervised practical report.
- Git commits and pushed internship branches.

### Final Verification

The final Day 39 project checks were completed successfully:

- `npm ci`
- `npx tsc -b`
- `npm run test:run` â€“ 5 tests passed
- `npm run lint`
- `npm run build`

The Day 40 practical checks were also confirmed as passed.

GitHub work was pushed through dedicated internship branches, with pull requests prepared for review.

---

## 7. Reflection and Learning Outcomes

Month 2 helped me move from understanding individual React concepts to applying them in a more complete frontend application.

I gained practical experience in:

- Building reusable React components.
- Managing application state.
- Developing responsive interfaces.
- Integrating frontend applications with GraphQL APIs.
- Working with Apollo Client and cache management.
- Handling loading, validation, and network errors.
- Writing and running automated tests.
- Debugging and verifying production builds.
- Using Git and GitHub for project submissions and collaboration.

The most valuable part of this month was working on the TaskFlow dashboard and understanding how different frontend concepts work together in a real application.

---

## 8. Conclusion

The second month of my internship at CodAvatar provided valuable practical experience in modern frontend development.

Through the completion of the Week 5â€“8 activities, I strengthened my understanding of React, TypeScript, Tailwind CSS, GraphQL, Apollo Client, testing, and application verification.

I also completed the practical work and documentation for the eight-week internship roadmap.

This experience has improved my confidence in developing, integrating, testing, and maintaining frontend applications and has provided a stronger foundation for my continued growth as a Frontend Developer.

---

**Prepared by:**
Kaushal Lamichhane
Frontend Developer Intern
CodAvatar
