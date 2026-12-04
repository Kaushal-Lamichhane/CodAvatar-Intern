# Day 33 — Review Evidence

## Completed
- Installed @apollo/client, graphql, rxjs, and graphql-yoga.
- Created a local GraphQL Yoga backend.
- Configured ApolloClient with HttpLink and InMemoryCache.
- Connected ApolloProvider to React.
- Created and executed the GET_TASKS query.
- Used useLazyQuery to compare cache policies.

## Cache Policy Experiment

| Policy | First fetch | Second fetch | Total |
|---|---:|---:|---:|
| cache-first | 1 | 0 | 1 |
| network-only | 1 | 1 | 2 |

## Quality Checks
- npm run lint: Passed
- npm run build: Passed

## Notes
The experiment used a local in-memory GraphQL backend.
