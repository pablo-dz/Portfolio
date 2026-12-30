import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

jest.mock("./components/Particle", () => () => null);
jest.mock("./components/Home/Spiral", () => () => null);
jest.mock("./components/About/About", () => () => null);
jest.mock("./components/ScrollToTop", () => () => null);
jest.mock("./components/ScrollReveal", () => ({ children }) => children);
jest.mock("./components/PhotoReveal", () => ({ children }) => children);

test("starts in Spanish and switches the page to English", () => {
  render(<App />);

  expect(screen.getByText("Portafolio")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Switch language to English" })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Encuéntrame en/i })
  ).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", { name: "Switch language to English" })
  );

  expect(screen.getByText("Portfolio")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Home/i })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Find me on/i })
  ).toBeInTheDocument();
});

test("shows the thesis first on the projects page in both languages", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: "Proyectos" }));

  const heading = screen.getByRole("heading", { name: "Mis Trabajos" });
  const projects = within(heading.closest(".project-section"));
  const firstRepo = () => projects.getAllByRole("button", { name: "GitHub" })[0];
  const thesisRepo = "https://github.com/pablo-dz/muse-agn-mergers";

  expect(firstRepo()).toHaveAttribute("href", thesisRepo);
  expect(screen.getByText(/mi tesis de licenciatura/)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Tesis (PDF)" })).toHaveAttribute(
    "href",
    "https://raw.githubusercontent.com/pablo-dz/muse-agn-mergers/main/report/thesis.pdf"
  );

  fireEvent.click(
    screen.getByRole("button", { name: "Switch language to English" })
  );
  expect(firstRepo()).toHaveAttribute("href", thesisRepo);
  expect(screen.getByText(/my undergraduate thesis/)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Thesis (PDF)" })).toBeInTheDocument();
});
