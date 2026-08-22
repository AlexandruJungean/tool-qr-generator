import type { KeyboardEvent } from "react";
import type { PayloadType } from "@/types/payload";
import { PAYLOAD_TYPES } from "./form";

export function PayloadTypeSelector({
  value,
  onChange,
}: {
  value: PayloadType;
  onChange: (type: PayloadType) => void;
}) {
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = PAYLOAD_TYPES.findIndex((type) => type.id === value);
    if (index < 0) {
      return;
    }
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      onChange(PAYLOAD_TYPES[(index + 1) % PAYLOAD_TYPES.length]!.id);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      onChange(
        PAYLOAD_TYPES[(index - 1 + PAYLOAD_TYPES.length) % PAYLOAD_TYPES.length]!
          .id,
      );
    }
    if (event.key === "Home") {
      event.preventDefault();
      onChange(PAYLOAD_TYPES[0]!.id);
    }
    if (event.key === "End") {
      event.preventDefault();
      onChange(PAYLOAD_TYPES[PAYLOAD_TYPES.length - 1]!.id);
    }
  }

  return (
    <div
      role="radiogroup"
      aria-label="Payload type"
      className="flex flex-wrap gap-1.5"
      onKeyDown={handleKeyDown}
    >
      {PAYLOAD_TYPES.map((type) => {
        const selected = value === type.id;
        return (
          <button
            key={type.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-controls="payload-fields"
            tabIndex={selected ? 0 : -1}
            className={`rounded-lg px-2.5 py-1.5 text-sm ${
              selected
                ? "bg-brand text-background-deep"
                : "bg-white/[0.03] text-text-secondary hover:text-text"
            }`}
            onClick={() => onChange(type.id)}
          >
            {type.label}
          </button>
        );
      })}
    </div>
  );
}
