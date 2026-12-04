# API Contract Record – TaskFlow

## 1. Backend Information

- API type: GraphQL
- Endpoint: `http://localhost:4000/graphql`
- Backend: GraphQL Yoga
- Frontend: React + TypeScript
- API client: Apollo Client

## 2. Authentication / User Identification

The backend identifies demo users through the HTTP header:

`x-user-id`

Available demo users:
- `user-1`
- `user-2`

Requests without this header are rejected with an unauthorized error.

Note: This is demo user identification, not production authentication.

## 3. Task Data Structure

Each task contains:

| Field | Type |
|---|---|
| id | ID |
| title | String |
| priority | Priority |
| status | TaskStatus |
| ownerId | String |

### Priority values
- LOW
- NORMAL
- HIGH

### Status values
- OPEN
- IN_PROGRESS
- DONE

## 4. Query

### tasks

Returns tasks belonging to the current demo user.

Arguments:
- `limit: Int`
- `offset: Int`

Response:
- `items`: Task array
- `total`: Total number of matching tasks

## 5. Mutations

### createTask(input: TaskInput!)

Creates a task.

### updateTask(id: ID!, input: TaskInput!)

Updates an existing task.

### deleteTask(id: ID!)

Deletes a task.

### TaskInput

- title: String
- priority: Priority
- status: TaskStatus

Title validation:
- Minimum length: 5 characters
- Maximum length: 80 characters

## 6. Error Handling

| Scenario | Expected behavior |
|---|---|
| Invalid title | GraphQL validation error |
| Missing user ID | Unauthorized error |
| Failed mutation | Mutation error |
| Backend unavailable | Network/connection error |

The frontend handles loading, error, empty, and successful response states.

## 7. Apollo Client Cache Strategy

- Uses Apollo Client `InMemoryCache`.
- Uses query refetching after task mutations.
- Clears the cache when switching demo users.
- Prevents previously cached user data from appearing after switching users.

## 8. Integration Verification

- Successful query: PASS
- Empty task response: PASS
- Invalid title validation: PASS
- Unauthorized request: PASS
- Backend unavailable: PASS
- Frontend recovery after backend restart: PASS

## 9. Notes and Limitations

- Backend data is stored in memory and resets when the server restarts.
- Demo user headers are not a replacement for secure authentication.
- This API is intended for internship learning and integration testing.