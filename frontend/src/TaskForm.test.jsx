import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { TaskForm } from "./TaskForm";

describe("TaskForm Component", () => {
  it("renders correctly", () => {
    render(<TaskForm onAdd={() => {}} disabled={false} />);
    expect(screen.getByPlaceholderText(/new task title/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add/i })).toBeInTheDocument();
  });

  it("calls onAdd with input value and clears it on submit", () => {
    const mockOnAdd = vi.fn();
    render(<TaskForm onAdd={mockOnAdd} disabled={false} />);
    
    const input = screen.getByPlaceholderText(/new task title/i);
    const button = screen.getByRole("button", { name: /add/i });

    fireEvent.change(input, { target: { value: "New Mission" } });
    fireEvent.click(button);

    expect(mockOnAdd).toHaveBeenCalledWith("New Mission");
    expect(input.value).toBe("");
  });

  it("shows error when submitting empty title", () => {
    render(<TaskForm onAdd={() => {}} disabled={false} />);
    const button = screen.getByRole("button", { name: /add/i });

    fireEvent.click(button);
    expect(screen.getByText(/cannot be empty/i)).toBeInTheDocument();
  });

  it("disables input and button when disabled prop is true", () => {
    render(<TaskForm onAdd={() => {}} disabled={true} />);
    expect(screen.getByPlaceholderText(/new task title/i)).toBeDisabled();
    expect(screen.getByRole("button", { name: /add/i })).toBeDisabled();
  });
});
