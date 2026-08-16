"use client";

import { useEffect, useRef } from "react";
import { EXPORT_SIZES } from "@/lib/qr/defaults";
import { CustomizePanel } from "./CustomizePanel";
import { PAYLOAD_TYPES } from "./form";
import { PayloadFields } from "./PayloadFields";
import { QrPreview } from "./QrPreview";
import { useGenerator } from "./useGenerator";

export function Generator() {
  const {
    form,
    setForm,
    changeType,
    reset,
    foreground,
    setForeground,
    background,
    setBackground,
    moduleStyle,
    setModuleStyle,
    cornerStyle,
    setCornerStyle,
    quietZoneModules,
    setQuietZone,
    errorCorrection,
    setErrorCorrection,
    exportSize,
    setExportSize,
    logo,
    logoNotice,
    logoError,
    addLogo,
    removeLogo,
    status,
    errorMessage,
    encoded,
    logoModules,
    warnings,
    canExport,
    downloadPng,
    downloadSvg,
  } = useGenerator();
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [form.type]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)]">
        <section className="space-y-4">
          <fieldset>
            <legend className="sr-only">Payload type</legend>
            <div
              className="flex flex-wrap gap-1"
              role="tablist"
              aria-label="Payload type"
            >
              {PAYLOAD_TYPES.map((type) => {
                const selected = form.type === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`rounded-md px-3 py-1.5 text-sm ${
                      selected
                        ? "bg-brand text-background-deep"
                        : "bg-white/[0.03] text-text-secondary hover:text-text"
                    }`}
                    onClick={() => changeType(type.id)}
                  >
                    {type.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <PayloadFields
            form={form}
            setForm={setForm}
            errorMessage={errorMessage}
            inputRef={inputRef}
          />
        </section>
        <section className="space-y-3">
          <div className="rounded-lg bg-white p-3">
            <QrPreview
              encoded={encoded}
              status={status}
              quietZoneModules={quietZoneModules}
              foreground={foreground}
              background={background}
              moduleStyle={moduleStyle}
              cornerStyle={cornerStyle}
              logo={logo}
              logoModules={logoModules}
            />
          </div>
          {warnings.map((warning) => (
            <p key={warning.kind} className="text-sm text-text-secondary" role="status">
              {warning.message}
            </p>
          ))}
        </section>
      </div>

      <div className="sticky bottom-0 z-20 -mx-4 flex flex-col gap-3 border-t border-white/5 bg-background/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:flex-row sm:items-end sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-end">
          <button
            type="button"
            className="rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-background-deep disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!canExport}
            onClick={() => {
              void downloadPng();
            }}
          >
            Download PNG
          </button>
          <div>
            <label htmlFor="export-size" className="text-xs text-text-muted">
              PNG size
            </label>
            <select
              id="export-size"
              className="mt-1 block rounded-md border border-white/10 bg-background-deep px-3 py-2 text-sm"
              value={exportSize}
              onChange={(event) =>
                setExportSize(
                  Number(event.target.value) as (typeof EXPORT_SIZES)[number],
                )
              }
            >
              {EXPORT_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}×{size}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            className="rounded-md border border-white/15 px-4 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!canExport}
            onClick={downloadSvg}
          >
            Download SVG
          </button>
          <button
            type="button"
            className="text-sm text-text-muted underline"
            onClick={reset}
          >
            Reset
          </button>
        </div>
      </div>

      <CustomizePanel
        foreground={foreground}
        setForeground={setForeground}
        background={background}
        setBackground={setBackground}
        moduleStyle={moduleStyle}
        setModuleStyle={setModuleStyle}
        cornerStyle={cornerStyle}
        setCornerStyle={setCornerStyle}
        quietZoneModules={quietZoneModules}
        setQuietZone={setQuietZone}
        errorCorrection={errorCorrection}
        setErrorCorrection={setErrorCorrection}
        logo={logo}
        logoNotice={logoNotice}
        logoError={logoError}
        addLogo={addLogo}
        removeLogo={removeLogo}
      />
    </div>
  );
}
