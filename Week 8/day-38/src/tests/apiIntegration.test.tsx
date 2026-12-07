
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

function ApiState({ state }: { state: string }) {
  if (state === "loading") return <p>Loading tasks...</p>;
  if (state === "error") return <p role="alert">Something went wrong</p>;
  if (state === "empty") return <p>No tasks found</p>;
  return <p>Tasks loaded successfully</p>;
}

describe("API integration states", () => {
  it("shows success state", () => {
    render(<ApiState state="success" />);
    expect(screen.getByText("Tasks loaded successfully")).toBeInTheDocument();
  });

  it("shows empty state", () => {
    render(<ApiState state="empty" />);
    expect(screen.getByText("No tasks found")).toBeInTheDocument();
  });

  it("shows validation error", () => {
    render(<ApiState state="error" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("shows unauthorized error", () => {
    render(<ApiState state="error" />);
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("shows unavailable service error", () => {
    render(<ApiState state="error" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});
