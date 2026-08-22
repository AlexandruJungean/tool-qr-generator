"use client";

import { useEffect, useRef } from "react";
import { EXPORT_SIZES, isTransparentBackground } from "@/lib/qr/defaults";
import { CustomizePanel } from "./CustomizePanel";
import { PayloadFields } from "./PayloadFields";
import { PayloadTypeSelector } from "./PayloadTypeSelector";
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
    finderRadius,
    setFinderRadius,
    quietZoneModules,
    setQuietZone,
    errorCorrection,
    setErrorCorrection,
    exportSize,
    setExportSize,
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
    customizeOpen,
    setCustomizeOpen,
    status,
    errorMessage,
    errorField,
    encoded,
    logoModules,
    warnings,
    canExport,
    exportError,
    exportNotice,
    downloadPng,
    downloadSvg,
    focusEpoch,
  } = useGenerator();
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [form.type, focusEpoch]);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] lg:items-start">
      <section className="space-y-4 lg:col-start-1 lg:row-start-1">
        <PayloadTypeSelector value={form.type} onChange={changeType} />
        <div id="payload-fields" role="region" aria-label="Payload fields">
          <PayloadFields
            form={form}
            setForm={setForm}
            errorMessage={errorMessage}
            errorField={errorField}
            inputRef={inputRef}
          />
        </div>
      </section>
      <section
        className="space-y-3 lg:col-start-2 lg:row-start-1"
        aria-label="Preview"
        aria-busy={status === "editing"}
      >
        <div
          className={`rounded-lg p-3 ${isTransparentBackground(background) ? "qr-preview-check" : "bg-white"}`}
        >
          <QrPreview
            encoded={encoded}
            status={status}
            quietZoneModules={quietZoneModules}
            foreground={foreground}
            background={background}
            moduleStyle={moduleStyle}
            cornerStyle={cornerStyle}
            finderRadius={finderRadius}
            logo={logo}
            logoModules={logoModules}
            logoCornerRadius={logoCornerRadius}
          />
        </div>
        {warnings.map((warning) => (
          <p key={warning.kind} className="text-sm text-text-secondary" role="status">
            {warning.message}
          </p>
        ))}
      </section>

      <div
        className="sticky bottom-0 z-20 -mx-4 flex flex-col gap-3 border-t border-white/5 bg-background/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none lg:col-start-1 lg:row-start-2"
        role="region"
        aria-label="Export"
      >
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
          <p id="export-status" className="sr-only" aria-live="polite">
            {exportError
              ? exportError
              : !canExport
                ? (errorMessage ??
                  "Export is disabled until the current input is valid.")
                : (exportNotice ?? "Export is ready for the current payload.")}
          </p>
          <button
            type="button"
            className="rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-background-deep disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!canExport}
            aria-describedby="export-status"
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
            aria-describedby="export-status"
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
        {exportError ? (
          <p className="text-sm text-error" role="alert">
            {exportError}
          </p>
        ) : null}
        {exportNotice ? (
          <p className="text-sm text-text-secondary" role="status">
            {exportNotice}
          </p>
        ) : null}
      </div>

      <div className="lg:col-start-2 lg:row-start-2">
        <CustomizePanel
          open={customizeOpen}
          onOpenChange={setCustomizeOpen}
          foreground={foreground}
          setForeground={setForeground}
          background={background}
          setBackground={setBackground}
          moduleStyle={moduleStyle}
          setModuleStyle={setModuleStyle}
          cornerStyle={cornerStyle}
          setCornerStyle={setCornerStyle}
          finderRadius={finderRadius}
          setFinderRadius={setFinderRadius}
          quietZoneModules={quietZoneModules}
          setQuietZone={setQuietZone}
          errorCorrection={errorCorrection}
          setErrorCorrection={setErrorCorrection}
          logo={logo}
          logoBusy={logoBusy}
          logoNotice={logoNotice}
          logoError={logoError}
          logoSideRatio={logoSideRatio}
          setLogoSideRatio={setLogoSideRatio}
          logoCornerRadius={logoCornerRadius}
          setLogoCornerRadius={setLogoCornerRadius}
          addLogo={addLogo}
          removeLogo={removeLogo}
        />
      </div>
    </div>
  );
}
