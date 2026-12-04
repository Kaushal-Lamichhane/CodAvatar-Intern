
# Day 33 — Apollo Client Notes

## 1. Apollo Client
Apollo Client manages GraphQL requests and stores returned data in its cache.

## 2. Important parts
- ApolloClient: Main client instance.
- HttpLink: Sends requests to the GraphQL endpoint.
- InMemoryCache: Stores query results.
- ApolloProvider: Makes the client available to React.
- useQuery: Automatically executes a query.
- useLazyQuery: Executes a query when triggered.

## 3. Cache policies

### cache-first
Checks the cache first. If complete data is available, it avoids another network request.

### network-only
Always requests fresh data from the server and updates the cache.

## 4. GraphQL endpoint
http://localhost:4000/graphql

## 5. Key learning
Apollo Client separates GraphQL communication from React UI components.
