import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import SeeProjectButton from "./SeeProjectButton";

describe("SeeProjectButton", () => {
  it("calls onToProject when clicked", async () => {
    // Arrange
    const user = userEvent.setup();
    const onToProject = vi.fn();

    render(<SeeProjectButton onToProject={onToProject} />);

    // Act
    const button = screen.getByRole("button", {
      name: /see projects/i,
    });

    await user.click(button);

    // Assert
    expect(onToProject).toHaveBeenCalledOnce();
  });
});
