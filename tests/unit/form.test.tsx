import { render, cleanup, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Select, TextField } from "../../src/components/ui/Form";

afterEach(cleanup);

it("links the label and help text to the input", () => {
  render(<TextField id="name" label="Name" help="As on your ID" />);
  const input = screen.getByLabelText("Name");
  expect(input.getAttribute("aria-describedby")).toBe("name-help");
  expect(input.getAttribute("aria-invalid")).toBeNull();
});

it("marks the input invalid and reads the error first", () => {
  render(<TextField id="phone" label="Phone" help="Numbers only" error="Enter a phone number" />);
  const input = screen.getByLabelText("Phone");
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.getAttribute("aria-describedby")).toBe("phone-error phone-help");
  expect(input.className).toContain("border-negative");
});

it("adds an empty first option from the placeholder", () => {
  render(<Select id="area" label="Area" placeholder="Not decided" defaultValue="" options={[{ value: "eyes", label: "Eyes" }]} />);
  const options = screen.getAllByRole("option");
  expect(options.map((option) => option.getAttribute("value"))).toEqual(["", "eyes"]);
});
