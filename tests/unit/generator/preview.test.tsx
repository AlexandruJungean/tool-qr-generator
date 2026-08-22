/** @vitest-environment happy-dom */

import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Generator } from "@/features/generator/Generator";

describe("generator preview", () => {
  it("shows a live QR after a valid URL is entered", async () => {
    render(<Generator />);
    const input = screen.getByLabelText("URL");
    fireEvent.change(input, { target: { value: "https://oradeaexperience.ro" } });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 300));
    });
    expect(input).toHaveProperty("value", "https://oradeaexperience.ro");
    expect(
      screen.queryByText("A live preview appears when the payload is valid."),
    ).toBeNull();
    expect(screen.getByRole("img", { name: "QR code preview" })).toBeTruthy();
  });
});

