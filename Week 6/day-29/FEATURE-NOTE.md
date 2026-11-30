# Day 29 — Modern React Feature Note

## Feature: useOptimistic

**Available in:** React 19

### Purpose
`useOptimistic` allows an application to display an expected state update immediately while an asynchronous operation is still pending.

### TaskFlow Example
When a user marks a task as complete:
1. The UI immediately shows the task as completed.
2. The server receives the update request.
3. When the operation finishes, the actual state is used.

### API Patterns

**Simple pattern:**
```tsx
const [optimisticState, setOptimisticState] =
  useOptimistic(initialState)
```

**Reducer pattern:**
```tsx
const [optimisticState, addOptimistic] =
  useOptimistic(initialState, reducer)
```

### Benefits
- Makes interfaces feel faster.
- Improves user experience during pending operations.
- Supports custom optimistic state updates through reducers.

### Limitations
- Does not save data to the server by itself.
- Requires an Action or Transition context for optimistic updates.
- Server failures still need proper error handling.

### Conclusion
`useOptimistic` is useful for responsive interfaces where users should see expected changes before server operations finish.