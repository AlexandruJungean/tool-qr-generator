import { useRef, useState } from "react";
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
      <div className="mt-4 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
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
          <p className="mt-2 text-xs text-text-muted">
            Rounded modules join neighboring dots into one continuous shape.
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
            hint="Rounds the three corner finder patterns as whole shapes."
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
            className="mt-1 w-full rounded-md border border-white/10 bg-background-deep px-3 py-2 text-sm"
            value={quietZoneModules}
            onChange={(event) => setQuietZone(Number(event.target.value))}
          />
          <p id="qr-quiet-zone-hint" className="mt-1 text-xs text-text-muted">
            Default is {RECOMMENDED_QUIET_ZONE_MODULES} modules. Smaller margins
            can make scanning harder.
          </p>
        </div>
        <div>
          <label htmlFor="qr-logo" className="text-sm font-semibold">
            Center logo
          </label>
          <p className="mt-1 text-xs text-text-muted">
            JPEG, PNG, or WebP only. The file is checked and re-encoded in this
            browser. It is not uploaded.
          </p>
          <input
            id="qr-logo"
            className="mt-2 block w-full text-sm"
            type="file"
            accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
            disabled={logoBusy}
            aria-busy={logoBusy}
            aria-describedby={logoBusy ? "qr-logo-busy" : undefined}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                void addLogo(file);
              }
              event.target.value = "";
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
                  Larger logos can trigger the coverage heuristic.
                </p>
              </div>
              <SliderField
                id="qr-logo-radius"
                label="Logo corner rounding"
                hint="The logo keeps its aspect ratio. Modules under the pad are omitted so they are not cut in half."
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
        <details className="rounded-md border border-white/10 p-3">
          <summary className="cursor-pointer text-sm font-semibold">
            Expert controls
          </summary>
          <div className="mt-3 space-y-3">
            <div>
              <label htmlFor="qr-ecc" className="text-sm font-semibold">
                Error correction
              </label>
              <select
                id="qr-ecc"
                className="mt-1 w-full rounded-md border border-white/10 bg-background-deep px-3 py-2 text-sm"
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
      </div>
    </details>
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
  const lastOpaque = useRef(
    isTransparentBackground(value)
      ? GENERATOR_DEFAULTS.background
      : value,
  );
  if (!isTransparentBackground(value)) {
    lastOpaque.current = value;
  }
  const transparent = isTransparentBackground(value);

  return (
    <div>
      <ColorField
        id="qr-background"
        label="Background"
        value={transparent ? lastOpaque.current : value}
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
              event.target.checked
                ? TRANSPARENT_BACKGROUND
                : lastOpaque.current,
            )
          }
        />
        Transparent background
      </label>
      <p className="mt-1 text-xs text-text-muted">
        PNG and SVG keep an alpha channel. Scanning depends on the surface
        behind the code.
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
      <div className="mt-1 flex items-center gap-2">
        <input
          id={id}
          type="color"
          disabled={disabled}
          className="h-10 w-12 rounded-md border border-white/10 bg-transparent disabled:opacity-50"
          value={normalizeHexColor(value) ?? "#000000"}
          onChange={(event) => onChange(event.target.value)}
        />
        <input
          id={`${id}-hex`}
          aria-label={`${label} hex`}
          aria-invalid={Boolean(draft) && !valid}
          aria-describedby={!valid ? `${id}-hex-error` : undefined}
          disabled={disabled}
          className="w-full rounded-md border border-white/10 bg-background-deep px-3 py-2 text-sm disabled:opacity-50"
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
