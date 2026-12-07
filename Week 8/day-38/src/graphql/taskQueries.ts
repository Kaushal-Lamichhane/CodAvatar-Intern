import { gql } from "@apollo/client";

// The query variables match the arguments added to the backend schema.
export const GET_TASKS = gql`
  query GetTasks(
    $limit: Int!
    $offset: Int!
    $status: TaskStatus
    $priority: Priority
  ) {
    tasks(
      limit: $limit
      offset: $offset
      status: $status
      priority: $priority
    ) {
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