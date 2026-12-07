import { createServer } from "node:http";
import { createYoga, createSchema } from "graphql-yoga";
import { GraphQLError } from "graphql";

// Temporary in-memory task database.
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
  {
    id: "4",
    title: "Learn TypeScript",
    priority: "NORMAL",
    status: "OPEN",
    ownerId: "user-2",
  },
];

let nextId = 5;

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

  input TaskInput {
    title: String!
    priority: Priority!
    status: TaskStatus!
  }

  type TaskPage {
    items: [Task!]!
    total: Int!
  }

  type Query {
    tasks(
      limit: Int = 20
      offset: Int = 0
      status: TaskStatus
      priority: Priority
    ): TaskPage!
  }

  type Mutation {
    createTask(input: TaskInput!): Task!
    updateTask(id: ID!, input: TaskInput!): Task!
    deleteTask(id: ID!): ID!
  }
`;

const resolvers = {
  Query: {
    tasks: (_, { limit = 20, offset = 0, status, priority }, context) => {
      const userId = context.request.headers.get("x-user-id");

      if (!userId) {
        throw new GraphQLError("Unauthorized: Please log in.");
      }

      // Keep each user's tasks private, then apply any selected filters.
      const filteredTasks = tasks.filter(
        (task) =>
          task.ownerId === userId &&
          (!status || task.status === status) &&
          (!priority || task.priority === priority),
      );

      const safeLimit = Math.min(50, Math.max(1, limit));
      const safeOffset = Math.max(0, offset);

      return {
        items: filteredTasks.slice(safeOffset, safeOffset + safeLimit),
        total: filteredTasks.length,
      };
    },
  },

  Mutation: {
    createTask: (_, { input }, context) => {
      const userId = context.request.headers.get("x-user-id");

      if (!userId) {
        throw new GraphQLError("Unauthorized: Please log in.");
      }

      if (input.title.trim().length < 5 || input.title.trim().length > 80) {
        throw new GraphQLError("Title must be between 5 and 80 characters.");
      }

      // Intentional failure for Day 34 testing.
      if (input.title === "Fail mutation") {
        throw new Error("Simulated mutation failure.");
      }

      const newTask = {
        id: String(nextId++),
        title: input.title.trim(),
        priority: input.priority,
        status: input.status,
        ownerId: userId,
      };

      tasks.push(newTask);

      return newTask;
    },

    updateTask: (_, { id, input }, context) => {
      const userId = context.request.headers.get("x-user-id");

      if (!userId) {
        throw new Error("Unauthorized: Please log in.");
      }

      if (input.title.trim().length < 5 || input.title.trim().length > 80) {
        throw new Error("Title must be between 5 and 80 characters.");
      }

      const task = tasks.find(
        (item) => item.id === id && item.ownerId === userId,
      );

      if (!task) {
        throw new Error("Task not found.");
      }

      Object.assign(task, {
        title: input.title.trim(),
        priority: input.priority,
        status: input.status,
      });

      return task;
    },

    deleteTask: (_, { id }, context) => {
      const userId = context.request.headers.get("x-user-id");

      if (!userId) {
        throw new Error("Unauthorized: Please log in.");
      }

      const index = tasks.findIndex(
        (task) => task.id === id && task.ownerId === userId,
      );

      if (index === -1) {
        throw new Error("Task not found.");
      }

      tasks.splice(index, 1);

      return id;
    },
  },
};

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
});

const server = createServer(yoga);

server.listen(4000, () => {
  console.log("GraphQL server running at http://localhost:4000/graphql");
});
