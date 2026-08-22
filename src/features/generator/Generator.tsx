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
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,26rem)] lg:items-start xl:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)_minmax(20rem,24rem)]">
      <section className="space-y-4">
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

      <aside
        className={`flex flex-col gap-3 lg:sticky lg:top-3 xl:contents ${
          customizeOpen
            ? "lg:h-[calc(100dvh-1.5rem)] lg:overflow-hidden xl:h-auto xl:overflow-visible"
            : ""
        }`}
      >
        <div
          className={`flex flex-col gap-3 ${
            customizeOpen
              ? "sticky top-0 z-10 bg-background/95 py-2 lg:static lg:bg-transparent lg:py-0 xl:sticky xl:top-3 xl:self-start"
              : "xl:sticky xl:top-3 xl:self-start"
          }`}
        >
          <section
            className="space-y-2"
            aria-label="Preview"
            aria-busy={status === "editing"}
          >
            <div
              className={`rounded-lg p-3 ${
                customizeOpen
                  ? "mx-auto max-w-[11rem] lg:mx-0 lg:max-w-[16rem] xl:max-w-none"
                  : ""
              } ${isTransparentBackground(background) ? "qr-preview-check" : "bg-white"}`}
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

          <div
            className="flex flex-col gap-2"
            role="region"
            aria-label="Export"
          >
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
                className="rounded-md bg-brand px-3 py-2 text-sm font-semibold text-background-deep disabled:cursor-not-allowed disabled:opacity-50"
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
                  className="rounded-md border border-white/10 bg-background-deep px-2.5 py-2 text-sm"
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
                className="rounded-md border border-white/15 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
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
          className={
            customizeOpen
              ? "customize-scroll min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain xl:max-h-[calc(100dvh-8rem)] xl:self-start xl:overflow-y-auto"
              : "xl:sticky xl:top-3 xl:self-start"
          }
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
      </aside>
    </div>
  );
}
