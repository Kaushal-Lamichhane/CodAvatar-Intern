
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

// Sends GraphQL requests to our local backend.
const httpLink = new HttpLink({
  uri: "http://localhost:4000/graphql",
});

// Stores query results in the browser's memory.
const cache = new InMemoryCache();

// Creates the Apollo Client instance.
export const client = new ApolloClient({
  link: httpLink,
  cache,
});
