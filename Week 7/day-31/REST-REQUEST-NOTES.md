# Day 31 — REST Request Notes

## 1. REST API Overview

REST (Representational State Transfer) allows frontend applications to communicate with backend services through HTTP requests.

For this exercise, I used JSON Server to create a mock REST API.

**API endpoint:** `/api/tasks`

## 2. HTTP Request

| Method | Purpose |
|---|---|
| GET | Retrieve tasks |
| POST | Create a task |
| PUT | Replace a task |
| PATCH | Update part of a task |
| DELETE | Delete a task |

Day 31 practical implementation focuses on GET requests.

## 3. Fetch API

Used JavaScript `fetch()` to retrieve tasks:

```ts
const response = await fetch('/api/tasks')

if (!response.ok) {
  throw new Error(`Failed to fetch tasks: ${response.status}`)
}

const tasks = await response.json()
```

`fetch()` does not automatically reject for HTTP errors such as 404 or 500. Checking `response.ok` allows the application to handle these failures.

## 4. Request States

The application supports:

- **Loading:** Request is in progress.
- **Error:** Request failed.
- **Empty:** Request succeeded but returned an empty array.
- **Success:** Request succeeded and returned tasks.

## 5. Request Cancellation

Used `AbortController` to cancel requests when the effect is cleaned up.

The `AbortError` is handled separately so intentional cancellation is not displayed as a normal API failure.

## 6. Error Recovery

Added a Retry button. Clicking it increments a retry counter, causing the effect to run again and send a fresh request.

## 7. Vite Proxy

Configured Vite to forward `/api` requests to JSON Server at `http://localhost:3001`.

This keeps the frontend API URL clean and avoids hardcoding the backend address in API functions.

## 8. Testing

Verified:
- Three tasks load successfully.
- API failure displays an error and Retry button.
- Restarting the API and retrying restores the task list.
- An empty task array displays "No tasks found."
- Browser Network tab shows the GET request and response.

## 9. Final Checks

- `npm run lint` — passed.
- `npm run build` — passed.

## Conclusion

Implemented a basic REST client using TypeScript and Fetch API, with request cancellation, error handling, retry functionality, and observable UI states.