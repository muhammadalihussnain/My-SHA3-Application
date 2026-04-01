import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders without crashing", () => {
    render(<App />);
    expect(screen.getByText(/Get started/i)).toBeInTheDocument();
  });

  it("displays the counter button", () => {
    render(<App />);
    expect(
      screen.getByRole("button", { name: /Count is 0/i }),
    ).toBeInTheDocument();
  });

  it("increments count when button is clicked", () => {
    render(<App />);
    const button = screen.getByRole("button", { name: /Count is 0/i });
    fireEvent.click(button);
    expect(
      screen.getByRole("button", { name: /Count is 1/i }),
    ).toBeInTheDocument();
  });

  it("increments count multiple times", () => {
    render(<App />);
    const button = screen.getByRole("button", { name: /Count is 0/i });
    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);
    expect(
      screen.getByRole("button", { name: /Count is 3/i }),
    ).toBeInTheDocument();
  });

  it("displays documentation links", () => {
    render(<App />);
    expect(screen.getByText("Documentation")).toBeInTheDocument();
    expect(screen.getByText("Connect with us")).toBeInTheDocument();
  });

  it("has working links", () => {
    render(<App />);
    const viteLink = screen.getByText("Explore Vite");
    const reactLink = screen.getByText("Learn more");

    expect(viteLink.closest("a")).toHaveAttribute("href", "https://vite.dev/");
    expect(reactLink.closest("a")).toHaveAttribute(
      "href",
      "https://react.dev/",
    );
  });
});
