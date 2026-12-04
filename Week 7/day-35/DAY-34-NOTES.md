
# Day 34 — Mutations, Cache and Sessions

## Concepts
- GraphQL mutations
- Mutation variables
- Apollo useMutation
- Refetching queries
- Cache clearing
- Session switching
- Error handling

## Implementation
- Created task
- Updated task
- Deleted task
- Added two demo users
- Added user-specific task filtering
- Added mutation failure simulation
- Added visible mutation error handling

## Cache Strategy
Used refetchQueries after successful mutations.

Used client.clearStore() when switching users to prevent
previous user data from remaining in Apollo's cache.

## Backend
GraphQL Yoga
Endpoint: http://localhost:4000/graphql

## Acceptance Check
- [ ] Create task works
- [ ] Edit task works
- [ ] Delete task works
- [ ] Failed mutation displays an error
- [ ] Failed mutation does not add a task
- [ ] User 1 sees only User 1 tasks
- [ ] User 2 sees only User 2 tasks
- [ ] Switching back reloads the correct tasks

## Remaining Limitations
- Demo identity uses an HTTP header, not real authentication.
- Backend data is stored in memory and resets on restart.
