
import { createServer } from "node:http";
import { createYoga, createSchema } from "graphql-yoga";

// Our temporary task data (the server keeps it in memory).
const tasks = [
  {
    id: "1",
    title: "Learn React",
    priority: "HIGH",
    status: "DONE",
    ownerId: "user-1",
  },
  {
    id: "2",
    title: "Learn GraphQL",
    priority: "NORMAL",
    status: "IN_PROGRESS",
    ownerId: "user-1",
  },
  {
    id: "3",
    title: "Practice Apollo Client",
    priority: "HIGH",
    status: "OPEN",
    ownerId: "user-1",
  },
];

// GraphQL schema: defines what data clients can request.
const typeDefs = /* GraphQL */ `
  enum Priority {
    LOW
    NORMAL
    HIGH
  }

  enum TaskStatus {
    OPEN
    IN_PROGRESS
    DONE
  }

  type Task {
    id: ID!
    title: String!
    priority: Priority!
    status: TaskStatus!
    ownerId: ID!
  }

  type TaskPage {
    items: [Task!]!
    total: Int!
  }

  type Query {
    tasks(limit: Int = 20, offset: Int = 0): TaskPage!
  }
`;

// Resolvers: tell the server how to return requested data.
const resolvers = {
  Query: {
    tasks: (_, { limit, offset }) => {
      console.log("Tasks query received!");

      return {
        items: tasks.slice(offset, offset + limit),
        total: tasks.length,
      };
    },
  },
};
// Create the GraphQL Yoga application.
const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
});

// Start the HTTP server.
const server = createServer(yoga);

server.listen(4000, () => {
  console.log("GraphQL server running at http://localhost:4000/graphql");
});
