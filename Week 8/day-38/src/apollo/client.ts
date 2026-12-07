
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
} from "@apollo/client";

// Store the currently logged-in demo user.
export let currentUserId = "user-1";

// Create Apollo Client.
export const client = new ApolloClient({
  link: new HttpLink({
    uri: "http://localhost:4000/graphql",

    // Send the current user identity with every request.
    fetch: async (uri, options) => {
      return fetch(uri, {
        ...options,
        headers: {
          ...options?.headers,
          "x-user-id": currentUserId,
        },
      });
    },
  }),

  cache: new InMemoryCache(),
});

// Switch user and remove the previous user's cached data.
export async function switchUser(userId: string) {
  currentUserId = userId;

  // Clear existing cached data and refetch active queries.
  await client.clearStore();
}
