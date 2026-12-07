
import { useState } from "react";
import { switchUser } from "../apollo/client";

interface UserSwitcherProps {
  onUserChange: () => void;
}

export default function UserSwitcher({ onUserChange }: UserSwitcherProps) {
  const [userId, setUserId] = useState("user-1");
  const [switching, setSwitching] = useState(false);
  const [error, setError] = useState("");

  async function handleChange(newUserId: string) {
    setSwitching(true);
    setError("");

    try {
      await switchUser(newUserId);
      setUserId(newUserId);
      onUserChange();
    } catch {
      setError("Could not switch user. Please try again.");
    } finally {
      setSwitching(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <label htmlFor="demo-user">Demo user:</label>

      <select
        id="demo-user"
        value={userId}
        disabled={switching}
        onChange={(event) => void handleChange(event.target.value)}
        className="rounded border p-2"
      >
        <option value="user-1">User 1</option>
        <option value="user-2">User 2</option>
      </select>

      {switching && <span role="status">Switching user...</span>}

      {error && <p role="alert">{error}</p>}
    </div>
  );
}
