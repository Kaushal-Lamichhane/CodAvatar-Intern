# Day 36 – Apollo Pagination and URL Filters

## Objective
Implement server-side pagination and filtering using Apollo Client and GraphQL.

## Completed Work
- Added status and priority filter arguments to the GraphQL tasks query.
- Updated the backend resolver to filter tasks by status and priority.
- Added bounded pagination (minimum 1, maximum 50).
- Connected page, page size, status, and priority to URL search parameters.
- Reset pagination to page 1 when filters or page size change.
- Added Previous and Next navigation.
- Refetched tasks after create, edit, and delete operations.
- Added loading and error feedback.
- Integrated BrowserRouter to support URL search parameters.

## Verification
- [x] Status filtering
- [x] Priority filtering
- [x] Pagination navigation
- [x] Filter changes reset page to 1
- [x] Page size selection and bounds

## Technical Concepts Learned
- GraphQL query variables
- Server-side filtering
- Offset-based pagination
- React Router useSearchParams
- Apollo useQuery and refetch
- Loading and error states

## Result
Day 36 pagination and URL filter implementation completed.
