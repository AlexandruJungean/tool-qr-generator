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
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start lg:grid-cols-3">
      <section
        data-generator-column="payload"
        className="min-w-0 space-y-4 md:col-start-1 md:row-start-1"
      >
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

      <div
        data-generator-column="preview"
        className={`flex min-w-0 flex-col gap-3 md:col-start-2 md:row-start-1 md:sticky md:top-3 md:self-start ${
          customizeOpen
            ? "sticky top-0 z-10 bg-background/95 py-2 md:bg-transparent md:py-0"
            : ""
        }`}
      >
        <section
          className="space-y-2"
          aria-label="Preview"
          aria-busy={status === "editing"}
        >
          <div
            className={`overflow-hidden ${
              customizeOpen
                ? "mx-auto max-w-[11rem] md:mx-0 md:max-w-none"
                : ""
            } ${isTransparentBackground(background) ? "qr-preview-check" : ""}`}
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
            <p
              key={warning.kind}
              className="text-xs text-text-secondary"
              role="status"
            >
              {warning.message}
            </p>
          ))}
        </section>

        <div className="flex flex-col gap-2" role="region" aria-label="Export">
          <p id="export-status" className="sr-only" aria-live="polite">
            {exportError
              ? exportError
              : !canExport
                ? (errorMessage ??
                  "Export is disabled until the current input is valid.")
                : (exportNotice ?? "Export is ready for the current payload.")}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-background-deep transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-brand"
              disabled={!canExport}
              aria-describedby="export-status"
              onClick={() => {
                void downloadPng();
              }}
            >
              Download PNG
            </button>
            <div>
              <label htmlFor="export-size" className="sr-only">
                PNG size
              </label>
              <select
                id="export-size"
                className="rounded-lg border border-white/[0.06] bg-background-deep px-2.5 py-2 text-sm"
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
              className="rounded-lg border border-white/[0.12] px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!canExport}
              aria-describedby="export-status"
              onClick={downloadSvg}
            >
              Download SVG
            </button>
            <button
              type="button"
              className="px-1 text-sm text-text-muted underline"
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
            <p className="text-xs text-text-secondary" role="status">
              {exportNotice}
            </p>
          ) : null}
        </div>
      </div>

      <div
        data-generator-column="customize"
        className={`min-w-0 md:col-start-1 md:row-start-2 lg:col-start-3 lg:row-start-1 lg:self-start ${
          customizeOpen
            ? "customize-scroll lg:sticky lg:top-3 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto lg:overscroll-contain"
            : "lg:sticky lg:top-3"
        }`}
      >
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
