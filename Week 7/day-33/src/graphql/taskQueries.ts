
import { gql } from "@apollo/client";

// Ask the backend for a list of tasks.
export const GET_TASKS = gql`
  query GetTasks($limit: Int!, $offset: Int!) {
    tasks(limit: $limit, offset: $offset) {
      items {
        id
        title
        priority
        status
        ownerId
      }
      total
    }
  }
`;
