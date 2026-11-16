import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutLanguages from "./AboutLanguages";

describe("AboutLanguages", () => {
  it("renders all language labels", () => {
    render(<AboutLanguages />);

    expect(screen.getByText("Indonesia")).toBeInTheDocument();
    expect(screen.getByText("English")).toBeInTheDocument();
  });

  it("renders the correct percentages", () => {
    render(<AboutLanguages />);

    expect(screen.getByText("90%")).toBeInTheDocument();
    expect(screen.getByText("70%")).toBeInTheDocument();
  });

  it("sets the correct progress bar widths", () => {
    const { container } = render(<AboutLanguages />);

    const progressBars = container.querySelectorAll(
      '[aria-hidden="true"] > div',
    );

    expect(progressBars[0]).toHaveStyle({ width: "90%" });
    expect(progressBars[1]).toHaveStyle({ width: "70%" });
  });
});
