import { useState, type DragEvent } from "react";
import { fieldClass } from "./Field";
import {
  ERROR_CORRECTION_LEVELS,
  GENERATOR_DEFAULTS,
  TRANSPARENT_BACKGROUND,
  isTransparentBackground,
  type CornerStyle,
  type ErrorCorrectionLevel,
  type ModuleStyle,
} from "@/lib/qr/defaults";
import type { ProcessedLogo } from "@/lib/images/process";
import {
  MAX_QUIET_ZONE_MODULES,
  MIN_QUIET_ZONE_MODULES,
  RECOMMENDED_QUIET_ZONE_MODULES,
} from "@/lib/qr/quiet-zone";
import { normalizeHexColor } from "@/lib/export/svg-model";

export function CustomizePanel({
  open,
  onOpenChange,
  foreground,
  setForeground,
  background,
  setBackground,
  moduleStyle,
  setModuleStyle,
  cornerStyle,
  setCornerStyle,
  finderRadius,
  setFinderRadius,
  quietZoneModules,
  setQuietZone,
  errorCorrection,
  setErrorCorrection,
  logo,
  logoBusy,
  logoNotice,
  logoError,
  logoSideRatio,
  setLogoSideRatio,
  logoCornerRadius,
  setLogoCornerRadius,
  addLogo,
  removeLogo,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  foreground: string;
  setForeground: (value: string) => void;
  background: string;
  setBackground: (value: string) => void;
  moduleStyle: ModuleStyle;
  setModuleStyle: (value: ModuleStyle) => void;
  cornerStyle: CornerStyle;
  setCornerStyle: (value: CornerStyle) => void;
  finderRadius: number;
  setFinderRadius: (value: number) => void;
  quietZoneModules: number;
  setQuietZone: (value: number) => void;
  errorCorrection: ErrorCorrectionLevel;
  setErrorCorrection: (value: ErrorCorrectionLevel) => void;
  logo: ProcessedLogo | null;
  logoBusy: boolean;
  logoNotice: string | null;
  logoError: string | null;
  logoSideRatio: number;
  setLogoSideRatio: (value: number) => void;
  logoCornerRadius: number;
  setLogoCornerRadius: (value: number) => void;
  addLogo: (file: File) => Promise<void>;
  removeLogo: () => void;
}) {
  return (
    <details
      className="rounded-lg bg-white/[0.03] p-4"
      open={open}
      onToggle={(event) =>
        onOpenChange((event.currentTarget as HTMLDetailsElement).open)
      }
    >
      <summary className="cursor-pointer font-display text-base font-semibold">
        Customize
      </summary>
      <div className="mt-3 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <ColorField
            id="qr-foreground"
            label="Foreground"
            value={foreground}
            onChange={setForeground}
          />
          <BackgroundField value={background} onChange={setBackground} />
        </div>
        <fieldset>
          <legend className="text-sm font-semibold">Module style</legend>
          <div className="mt-2 flex gap-4 text-sm">
            {(["square", "rounded"] as const).map((style) => (
              <label key={style} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="module-style"
                  checked={moduleStyle === style}
                  onChange={() => setModuleStyle(style)}
                />
                {style === "square" ? "Square" : "Rounded"}
              </label>
            ))}
          </div>
          <p className="mt-1 text-xs text-text-muted">
            Rounded dots join neighbors into one shape.
          </p>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold">Corner style</legend>
          <div className="mt-2 flex gap-4 text-sm">
            {(["square", "rounded"] as const).map((style) => (
              <label key={style} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="corner-style"
                  checked={cornerStyle === style}
                  onChange={() => setCornerStyle(style)}
                />
                {style === "square" ? "Square" : "Rounded"}
              </label>
            ))}
          </div>
        </fieldset>
        {cornerStyle === "rounded" ? (
          <SliderField
            id="qr-finder-radius"
            label="Finder rounding"
            hint="Rounds the three finder patterns."
            min={0}
            max={1}
            step={0.05}
            value={finderRadius}
            onChange={setFinderRadius}
          />
        ) : null}
        <div>
          <label htmlFor="qr-quiet-zone" className="text-sm font-semibold">
            Quiet zone (modules)
          </label>
          <input
            id="qr-quiet-zone"
            type="number"
            min={MIN_QUIET_ZONE_MODULES}
            max={MAX_QUIET_ZONE_MODULES}
            aria-describedby="qr-quiet-zone-hint"
            className={fieldClass}
            value={quietZoneModules}
            onChange={(event) => setQuietZone(Number(event.target.value))}
          />
          <p id="qr-quiet-zone-hint" className="mt-1 text-xs text-text-muted">
            Default {RECOMMENDED_QUIET_ZONE_MODULES}. Smaller margins scan worse.
          </p>
        </div>
        <div>
          <label htmlFor="qr-logo" className="text-sm font-semibold">
            Center logo
          </label>
          <p className="mt-1 text-xs text-text-muted">
            JPEG, PNG, or WebP. Stays in this browser.
          </p>
          <LogoDrop
            disabled={logoBusy}
            onFile={(file) => {
              void addLogo(file);
            }}
          />
          {logoBusy ? (
            <p id="qr-logo-busy" className="mt-2 text-sm text-text-secondary" role="status">
              Checking and re-encoding the logo in this browser.
            </p>
          ) : null}
          {logo ? (
            <div className="mt-3 space-y-2">
              <button
                type="button"
                className="text-sm text-brand underline"
                onClick={removeLogo}
              >
                Remove logo
              </button>
              <div>
                <label htmlFor="qr-logo-size" className="text-sm font-semibold">
                  Logo size
                </label>
                <input
                  id="qr-logo-size"
                  type="range"
                  min={GENERATOR_DEFAULTS.minLogoSideRatio}
                  max={GENERATOR_DEFAULTS.maxLogoSideRatio}
                  step={0.01}
                  aria-valuemin={GENERATOR_DEFAULTS.minLogoSideRatio}
                  aria-valuemax={GENERATOR_DEFAULTS.maxLogoSideRatio}
                  aria-valuenow={logoSideRatio}
                  className="mt-1 w-full"
                  value={logoSideRatio}
                  onChange={(event) =>
                    setLogoSideRatio(Number(event.target.value))
                  }
                />
                <p className="mt-1 text-xs text-text-muted">
                  Large logos can warn about coverage.
                </p>
              </div>
              <SliderField
                id="qr-logo-radius"
                label="Logo corner rounding"
                hint="Keeps aspect ratio. Modules under the pad are omitted."
                min={0}
                max={1}
                step={0.05}
                value={logoCornerRadius}
                onChange={setLogoCornerRadius}
              />
            </div>
          ) : null}
          {logoNotice ? (
            <p className="mt-2 text-sm text-text-secondary" role="status">
              {logoNotice}
            </p>
          ) : null}
          {logoError ? (
            <p className="mt-2 text-sm text-error" role="alert">
              {logoError}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="qr-ecc" className="text-sm font-semibold">
            Error correction
          </label>
          <select
            id="qr-ecc"
            className={fieldClass}
            value={errorCorrection}
            onChange={(event) =>
              setErrorCorrection(
                event.target.value as (typeof ERROR_CORRECTION_LEVELS)[number],
              )
            }
          >
            {ERROR_CORRECTION_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
      </div>
    </details>
  );
}

function LogoDrop({
  disabled,
  onFile,
}: {
  disabled: boolean;
  onFile: (file: File) => void;
}) {
  const [dragDepth, setDragDepth] = useState(0);
  const dragging = dragDepth > 0;

  function takeFile(files: FileList | null) {
    const file = files?.[0];
    if (file) {
      onFile(file);
    }
  }

  function handleDragEnter(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (disabled) {
      return;
    }
    setDragDepth((count) => count + 1);
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.dataTransfer.dropEffect = disabled ? "none" : "copy";
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragDepth((count) => Math.max(0, count - 1));
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragDepth(0);
    if (!disabled) {
      takeFile(event.dataTransfer.files);
    }
  }

  return (
    <div
      className={`mt-2 rounded-lg border border-dashed px-3 py-4 text-center text-sm transition-colors ${
        dragging
          ? "border-brand bg-[rgba(103,139,158,0.06)] text-text"
          : "border-white/[0.12] text-text-secondary"
      } ${disabled ? "opacity-50" : ""}`}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        id="qr-logo"
        className="sr-only"
        type="file"
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        disabled={disabled}
        aria-busy={disabled}
        aria-describedby={disabled ? "qr-logo-busy" : undefined}
        onChange={(event) => {
          takeFile(event.target.files);
          event.target.value = "";
        }}
      />
      <label
        htmlFor="qr-logo"
        className="flex cursor-pointer flex-col items-center justify-center gap-2"
      >
        <UploadIcon className="h-10 w-10 text-brand-light" />
        <span>
          <span className="font-semibold text-text">Choose a file</span>
          <span className="hidden md:inline"> or drop an image here</span>
        </span>
      </label>
    </div>
  );
}

function UploadIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M24 8v22" />
      <path d="M16 16l8-8 8 8" />
      <path d="M10 32v4a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4v-4" />
    </svg>
  );
}

function SliderField({
  id,
  label,
  hint,
  min,
  max,
  step,
  value,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-describedby={`${id}-hint`}
        className="mt-1 w-full touch-none"
        value={value}
        onPointerDown={(event) => event.stopPropagation()}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <p id={`${id}-hint`} className="mt-1 text-xs text-text-muted">
        {hint}
      </p>
    </div>
  );
}

function BackgroundField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [lastOpaque, setLastOpaque] = useState(() =>
    isTransparentBackground(value)
      ? GENERATOR_DEFAULTS.background
      : value,
  );
  const transparent = isTransparentBackground(value);
  if (!transparent && value !== lastOpaque) {
    setLastOpaque(value);
  }

  return (
    <div>
      <ColorField
        id="qr-background"
        label="Background"
        value={transparent ? lastOpaque : value}
        onChange={onChange}
        disabled={transparent}
      />
      <label className="mt-2 flex items-center gap-2 text-sm">
        <input
          id="qr-background-transparent"
          type="checkbox"
          checked={transparent}
          onChange={(event) =>
            onChange(
              event.target.checked ? TRANSPARENT_BACKGROUND : lastOpaque,
            )
          }
        />
        Transparent background
      </label>
      <p className="mt-1 text-xs text-text-muted">
        PNG/SVG keep alpha. Scanning depends on the surface behind.
      </p>
    </div>
  );
}

function ColorField({
  id,
  label,
  value,
  onChange,
  disabled = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const [draft, setDraft] = useState(value);
  const [seenValue, setSeenValue] = useState(value);
  if (value !== seenValue) {
    setSeenValue(value);
    setDraft(value);
  }
  const valid = normalizeHexColor(draft);

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <div
        className={`mt-1 flex overflow-hidden rounded-lg border border-white/[0.06] ${
          disabled ? "opacity-50" : ""
        }`}
      >
        <input
          id={id}
          type="color"
          disabled={disabled}
          className="color-fill"
          value={normalizeHexColor(value) ?? "#000000"}
          onChange={(event) => onChange(event.target.value)}
        />
        <input
          id={`${id}-hex`}
          aria-label={`${label} hex`}
          aria-invalid={Boolean(draft) && !valid}
          aria-describedby={!valid ? `${id}-hex-error` : undefined}
          disabled={disabled}
          className="min-w-0 flex-1 border-0 bg-background-deep px-3 py-2 text-sm"
          value={draft}
          spellCheck={false}
          autoComplete="off"
          onChange={(event) => {
            const next = event.target.value;
            setDraft(next);
            const normalized = normalizeHexColor(next);
            if (normalized) {
              onChange(normalized);
            }
          }}
          onBlur={() => setDraft(value)}
        />
      </div>
      {draft && !valid ? (
        <p id={`${id}-hex-error`} className="mt-1 text-sm text-error" role="alert">
          Use #RGB or #RRGGBB.
        </p>
      ) : null}
    </div>
  );
}
