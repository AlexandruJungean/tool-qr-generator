/** @vitest-environment happy-dom */

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Generator } from "@/features/generator/Generator";
import { PAYLOAD_TYPES } from "@/features/generator/form";

const CASES: Array<{ type: string; fill: () => void }> = [
  {
    type: "URL",
    fill: () => {
      fireEvent.change(screen.getByLabelText("URL"), {
        target: { value: "https://example.com/all-types" },
      });
    },
  },
  {
    type: "Text",
    fill: () => {
      fireEvent.click(screen.getByRole("radio", { name: "Text" }));
      fireEvent.change(screen.getByLabelText("Text"), {
        target: { value: "Hello QRMint from the in-browser text payload." },
      });
    },
  },
  {
    type: "Email",
    fill: () => {
      fireEvent.click(screen.getByRole("radio", { name: "Email" }));
      fireEvent.change(screen.getByLabelText("Recipient"), {
        target: { value: "user@example.com" },
      });
      fireEvent.change(screen.getByLabelText("Subject"), {
        target: { value: "Hello" },
      });
      fireEvent.change(screen.getByLabelText("Body"), {
        target: { value: "Hi there" },
      });
    },
  },
  {
    type: "Phone",
    fill: () => {
      fireEvent.click(screen.getByRole("radio", { name: "Phone" }));
      fireEvent.change(screen.getByLabelText("Phone number"), {
        target: { value: "+14155550100" },
      });
    },
  },
  {
    type: "SMS",
    fill: () => {
      fireEvent.click(screen.getByRole("radio", { name: "SMS" }));
      fireEvent.change(screen.getByLabelText("Recipients"), {
        target: { value: "+14155550100" },
      });
      fireEvent.change(screen.getByLabelText("Message"), {
        target: { value: "Hello from SMS" },
      });
    },
  },
  {
    type: "Wi-Fi",
    fill: () => {
      fireEvent.click(screen.getByRole("radio", { name: "Wi-Fi" }));
      fireEvent.change(screen.getByLabelText("Network name"), {
        target: { value: "CafeNet" },
      });
      fireEvent.change(screen.getByLabelText("Password"), {
        target: { value: "secret-pass" },
      });
    },
  },
  {
    type: "vCard",
    fill: () => {
      fireEvent.click(screen.getByRole("radio", { name: "vCard" }));
      fireEvent.change(screen.getByLabelText("Formatted name"), {
        target: { value: "Jane Doe" },
      });
      fireEvent.click(screen.getByText("Optional vCard fields"));
      fireEvent.change(screen.getByLabelText("Organization"), {
        target: { value: "Acme" },
      });
      fireEvent.change(screen.getByLabelText("Telephone"), {
        target: { value: "+14155550100" },
      });
      fireEvent.change(screen.getByLabelText("Email"), {
        target: { value: "jane@example.com" },
      });
    },
  },
];

async function expectLivePreview() {
  await waitFor(() => {
    expect(screen.getByRole("img", { name: "QR code preview" })).toBeTruthy();
  });
  expect(
    screen.queryByText("A live preview appears when the payload is valid."),
  ).toBeNull();
}

describe("generator preview", () => {
  afterEach(() => {
    cleanup();
  });

  it("covers every payload type in the live-preview cases", () => {
    expect(CASES.map((item) => item.type)).toEqual(
      PAYLOAD_TYPES.map((type) => type.label),
    );
  });

  it.each(CASES)("shows a live QR after a valid $type payload is entered", async ({
    fill,
  }) => {
    render(<Generator />);
    fill();
    await expectLivePreview();
  });
});

