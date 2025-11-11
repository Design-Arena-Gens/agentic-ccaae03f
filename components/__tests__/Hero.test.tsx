import { render, screen } from "@testing-library/react";
import Hero from "../Hero";

describe("Hero", () => {
  it("renders headline and CTA buttons", () => {
    render(<Hero />);
    expect(
      screen.getByText(
        "Orchestrate autonomous product squads with human-grade intuition."
      )
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /request a synthesis/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /explore insights/i })).toBeInTheDocument();
  });
});
