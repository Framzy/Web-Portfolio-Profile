import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ContactMeButton from "./ContactMeButton";

describe("ContactMeButton", () => {
  it("should render the correct email link", () => {
    render(<ContactMeButton />);

    const ContactLink = screen.getByRole("link", { name: /contact me/i });

    expect(ContactLink).toHaveAttribute(
      "href",
      "mailto:fardenramzy10@gmail.com",
    );
  });
});
