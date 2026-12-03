import { useState } from "react";
import { useLazyQuery } from "@apollo/client/react";
import { GET_TASKS } from "./graphql/taskQueries";

type Task = {
  id: string;
  title: string;
  priority: "LOW" | "NORMAL" | "HIGH";
  status: "OPEN" | "IN_PROGRESS" | "DONE";
  ownerId: string;
};

type GetTasksData = {
  tasks: {
    items: Task[];
    total: number;
  };
};

type GetTasksVariables = {
  limit: number;
  offset: number;
};

function App() {
  // Store the currently selected cache policy.
  const [policy, setPolicy] = useState<"cache-first" | "network-only">(
    "cache-first",
  );

  // This query only runs when we click the button.
  const [runTasks, { loading, error, data }] = useLazyQuery<
    GetTasksData,
    GetTasksVariables
  >(GET_TASKS, {
    // Apollo uses the currently selected policy.
    fetchPolicy: policy,
  });

  function handleFetch() {
    console.log("Fetch clicked. Policy:", policy);

    runTasks({
      variables: { limit: 10, offset: 0 },
    });
  }

  return (
    <main>
      <h1>Day 33 — Apollo Cache Experiment</h1>

      <h3>Select cache policy:</h3>

      <button onClick={() => setPolicy("cache-first")}>Cache First</button>

      <button onClick={() => setPolicy("network-only")}>Network Only</button>

      <p>Selected policy: {policy}</p>

      <button onClick={handleFetch} disabled={loading}>
        {loading ? "Fetching..." : "Fetch Tasks"}
      </button>

      {error && <p>Error: {error.message}</p>}

      {data && (
        <section>
          <h2>Tasks ({data.tasks.total})</h2>

          {data.tasks.items.map((task) => (
            <article key={task.id}>
              <h3>{task.title}</h3>
              <p>Priority: {task.priority}</p>
              <p>Status: {task.status}</p>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default App;
