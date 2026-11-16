import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutSection from "./AboutSection";
import userEvent from "@testing-library/user-event";

describe("AboutSection", () => {
  it("renders the main about content", () => {
    // Arrange
    const onNavigate = vi.fn();

    render(<AboutSection onNavigate={onNavigate} />);

    // Assert
    expect(
      screen.getByRole("heading", {
        name: /software developer/i,
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /contact me/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /see projects/i }),
    ).toBeInTheDocument();
  });

  it("should navigate to the project section when the 'See Projects' button is clicked", async () => {
    // Arrange
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(<AboutSection onNavigate={onNavigate} />);

    // Act
    const seeProjectsButton = screen.getByRole("button", {
      name: /see projects/i,
    });

    await user.click(seeProjectsButton);

    // Assert
    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(onNavigate).toHaveBeenCalledWith("project");
  });
});
