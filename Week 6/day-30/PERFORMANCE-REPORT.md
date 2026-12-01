# Day 30 — Performance Report

## 1. Objective

Review the TaskFlow dashboard's performance and understand how React memoization can avoid unnecessary recalculation.

## 2. Implementation

- Created a dashboard containing 500 sample tasks.
- Implemented search and status filtering.
- Used React's `useMemo` to cache filtered task results.
- Added React's `Profiler` to measure dashboard rendering.
- Kept the filtering calculation pure and dependent on `tasks`, `searchQuery`, and `statusFilter`.

## 3. Performance Measurement

The React Profiler was used to observe dashboard rendering.

| Interaction | Observation |
|---|---|
| Initial dashboard load | Dashboard rendered |
| Theme toggle | Dashboard rendered; filtering dependencies remained unchanged |
| Search input change | Dashboard rendered and filtering recalculated |
| Status filter change | Dashboard rendered and filtering recalculated |

**Important:** React Profiler's `actualDuration` and `baseDuration` measure rendering performance, not the filtering calculation alone.

## 4. Optimization Explanation

Before memoization, filtering would run whenever the dashboard rendered.

After using `useMemo`, React can reuse the previously calculated filtered task list when its dependencies have not changed.

The dependencies are:

- `tasks`
- `searchQuery`
- `statusFilter`

Changing the theme does not change these dependencies, so the filtering calculation can be reused.

## 5. Conclusion

The dashboard successfully combines routing, filtering, responsive UI, and performance measurement.

The `useMemo` implementation avoids unnecessary filtering recalculations when its dependencies remain unchanged. The React Profiler provides evidence of dashboard rendering behavior.

No specific performance improvement percentage is claimed because filtering duration was not measured separately.
