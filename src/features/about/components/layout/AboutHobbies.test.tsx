import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutHobbies from "./AboutHobbies";

describe("AboutHobbies", () => {
  it("renders all hobby labels", () => {
    render(<AboutHobbies />);

    const hobbies = [
      "Programming",
      "Gaming",
      "Music",
      "Movies",
      "Football",
      "Traveling",
    ];

    hobbies.forEach((hobby) => {
      expect(screen.getByText(hobby)).toBeInTheDocument();
    });
  });

  it("renders decorative images with empty alt text", () => {
    const { container } = render(<AboutHobbies />);

    const images = container.querySelectorAll("img");

    expect(images).toHaveLength(6);

    images.forEach((image) => {
      expect(image).toHaveAttribute("alt", "");
    });
  });
});
