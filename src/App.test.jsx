import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";

afterEach(() => {
  cleanup();
});

describe("CloudLaunch dashboard", () => {

  it("shows the dashboard and its services", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /deployment overview/i })
    ).toBeInTheDocument();

    expect(screen.getByText("Frontend Web")).toBeInTheDocument();
    expect(screen.getByText("API Service")).toBeInTheDocument();
  });

  it("updates deployment count when simulate deployment is clicked", () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole("button", { name: /simulate deployment/i })
    );

    expect(screen.getByText("13")).toBeInTheDocument();

    expect(screen.getByRole("status")).toHaveTextContent(
      /deployment completed successfully/i
    );
  });

});