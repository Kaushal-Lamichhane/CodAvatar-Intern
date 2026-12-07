
import { useState } from "react";
import { switchUser } from "../apollo/client";

interface UserSwitcherProps {
  onUserChange: () => void;
}

export default function UserSwitcher({
  onUserChange,
}: UserSwitcherProps) {
  const [userId, setUserId] = useState("user-1");
  const [switching, setSwitching] = useState(false);

  async function handleChange(newUserId: string) {
    setSwitching(true);

    try {
      await switchUser(newUserId);
      setUserId(newUserId);
      onUserChange();
    } finally {
      setSwitching(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <label htmlFor="demo-user">Demo user:</label>

      <select
        id="demo-user"
        value={userId}
        disabled={switching}
        onChange={(event) => handleChange(event.target.value)}
        className="rounded border p-2"
      >
        <option value="user-1">User 1</option>
        <option value="user-2">User 2</option>
      </select>

      {switching && <span>Switching...</span>}
    </div>
  );
}
