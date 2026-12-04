# Week 7 – Integration Report

## Project: TaskFlow
## Day: 35 – Integration Testing and Debugging

### 1. Objective
Verify frontend and backend integration using GraphQL, Apollo Client, and React. Test successful responses, empty data, validation errors, unauthorized access, and backend connection failures.

### 2. API Test Results

| Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|
| Successful API response | Return task data | 3 tasks returned for user-1 | PASS |
| Empty task list | Return total 0 and empty items | Returned total 0 and empty items for user-3 | PASS |
| Invalid task title | Return validation error | Title must be between 5 and 80 characters | PASS |
| Unauthorized request | Reject request without user ID | Unauthorized: Please log in. | PASS |
| Backend unavailable | Display connection error | Unable to connect to the remote server | PASS |

### 3. Frontend Verification

- Tasks loaded successfully when the backend was running.
- Frontend displayed an error when the backend was stopped.
- Frontend recovered and loaded tasks after restarting the backend.

Status: PASS

### 4. Debugging Performed

- Resolved port 4000 conflict (`EADDRINUSE`).
- Fixed GraphQL error messages by using `GraphQLError`.
- Verified validation errors and unauthorized access.
- Repeated API requests after restarting the backend.

### 5. Automated Verification

- Vitest tests: PASS
- ESLint: PASS
- TypeScript/Vite production build: PASS

### 6. Conclusion

The TaskFlow frontend and GraphQL backend were manually verified across successful, empty, validation-error, unauthorized, and unavailable-service scenarios.

Frontend recovery after backend restart was also verified.

Day 35 verification is complete.

### 7. Evidence

- Successful GraphQL response containing 3 tasks.
- Empty response for user-3.
- Validation error response.
- Unauthorized error response.
- Backend connection failure response.
- Frontend recovery after backend restart.
- Vitest, lint, and build results.