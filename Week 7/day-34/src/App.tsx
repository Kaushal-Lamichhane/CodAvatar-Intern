
import { useState } from "react";
import TaskList from "./components/TaskList";
import UserSwitcher from "./components/UserSwitcher";

export default function App() {
  const [userVersion, setUserVersion] = useState(0);

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">TaskFlow Dashboard</h1>

      <UserSwitcher
        onUserChange={() => setUserVersion((version) => version + 1)}
      />

      <TaskList key={userVersion} />
    </main>
  );
}
