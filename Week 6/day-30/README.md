# Day 30 — Performance Report

## Application
TaskFlow Dashboard

## Performance Area
Task filtering across 500 sample tasks.

## Potential Bottleneck
Filtering the task collection repeatedly when the dashboard renders, even when the task data and filters have not changed.

## Baseline Measurement
Temporarily run filtering directly during component rendering and record the console output.

| Test | Measured duration |
|---|---|
| Baseline filtering | Record actual result in ms |

## Optimization
Use React's `useMemo` to cache the filtering result.

Dependencies:
- `tasks`
- `searchQuery`
- `statusFilter`

## Optimized Measurement

| Test | Measured duration |
|---|---|
| Optimized filtering | Record actual result in ms |

## Behavior Verification
1. Search changes should trigger filtering.
2. Status filter changes should trigger filtering.
3. Adding a task should trigger filtering.
4. Changing the theme should not trigger filtering when dependencies remain unchanged.

## Conclusion
Compare the actual measurements and rendering behavior. Keep the optimization only if the evidence supports it and the application remains correct.