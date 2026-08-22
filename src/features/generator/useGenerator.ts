"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { serializeRestrictedSvg } from "@/lib/export/serialize-svg";
import { downloadBlob } from "@/lib/export/download";
import type { ProcessedLogo } from "@/lib/images/process";
import {
  GENERATOR_DEFAULTS,
  clampUnit,
  type CornerStyle,
  type ErrorCorrectionLevel,
  type ExportSize,
  type ModuleStyle,
} from "@/lib/qr/defaults";
import { encodeQrPayload, logoModuleSize, type EncodedQr } from "@/lib/qr/encode";
import { createJobGate } from "@/lib/qr/jobs";
import { layoutCenterLogo, logoHideRect } from "@/lib/qr/logo-layout";
import {
  RECOMMENDED_QUIET_ZONE_MODULES,
  resolveQuietZone,
} from "@/lib/qr/quiet-zone";
import { paintLogo, paintQr } from "@/lib/qr/render";
import { evaluateCompatibilityWarnings } from "@/lib/qr/warnings";
import type { PayloadType } from "@/types/payload";
import { emptyForm, serializeForm, type GeneratorForm } from "./form";

export type GeneratorStatus =
  | "empty"
  | "editing"
  | "invalid"
  | "preview"
  | "exported";

type SettledEncode =
  | { kind: "empty" }
  | { kind: "invalid"; message: string }
  | { kind: "preview"; encoded: EncodedQr; payload: string }
  | { kind: "error"; message: string };

export function useGenerator() {
  const [form, setForm] = useState<GeneratorForm>(() => emptyForm("url"));
  const [foreground, setForeground] = useState<string>(
    GENERATOR_DEFAULTS.foreground,
  );
  const [background, setBackground] = useState<string>(
    GENERATOR_DEFAULTS.background,
  );
  const [moduleStyle, setModuleStyle] = useState<ModuleStyle>(
    GENERATOR_DEFAULTS.moduleStyle,
  );
  const [cornerStyle, setCornerStyle] = useState<CornerStyle>(
    GENERATOR_DEFAULTS.cornerStyle,
  );
  const [finderRadius, setFinderRadiusState] = useState<number>(
    GENERATOR_DEFAULTS.finderRadius,
  );
  const [quietZoneModules, setQuietZoneModules] = useState<number>(
    GENERATOR_DEFAULTS.quietZoneModules,
  );
  const [errorCorrection, setErrorCorrection] = useState<ErrorCorrectionLevel>(
    GENERATOR_DEFAULTS.errorCorrection,
  );
  const [exportSize, setExportSize] = useState<ExportSize>(
    GENERATOR_DEFAULTS.exportSize,
  );
  const [logo, setLogo] = useState<ProcessedLogo | null>(null);
  const [logoNotice, setLogoNotice] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [logoSideRatio, setLogoSideRatio] = useState<number>(
    GENERATOR_DEFAULTS.logoSideRatio,
  );
  const [logoCornerRadius, setLogoCornerRadiusState] = useState<number>(
    GENERATOR_DEFAULTS.logoCornerRadius,
  );
  const [ecBeforeLogo, setEcBeforeLogo] = useState<ErrorCorrectionLevel>(
    GENERATOR_DEFAULTS.errorCorrection,
  );
  const [raisedEcForLogo, setRaisedEcForLogo] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [exportedKey, setExportedKey] = useState<string | null>(null);
  const [logoBusy, setLogoBusy] = useState(false);
  const [settled, setSettled] = useState<SettledEncode>({ kind: "empty" });
  const [focusEpoch, setFocusEpoch] = useState(0);
  const jobs = useRef(createJobGate());
  const logoJobs = useRef(createJobGate());

  const serialized = useMemo(() => serializeForm(form), [form]);

  useEffect(() => {
    const job = jobs.current.next();
    const timer = window.setTimeout(() => {
      if (!jobs.current.isCurrent(job)) {
        return;
      }
      if (serialized.kind === "empty") {
        setSettled({ kind: "empty" });
        return;
      }
      if (serialized.kind === "invalid") {
        setSettled({ kind: "invalid", message: serialized.message });
        return;
      }
      try {
        const encoded = encodeQrPayload(serialized.value, errorCorrection);
        if (!jobs.current.isCurrent(job)) {
          return;
        }
        setSettled({
          kind: "preview",
          encoded,
          payload: serialized.value,
        });
      } catch (error) {
        if (!jobs.current.isCurrent(job)) {
          return;
        }
        setSettled({
          kind: "error",
          message:
            error instanceof Error
              ? error.message
              : "The payload could not be encoded.",
        });
      }
    }, GENERATOR_DEFAULTS.debounceMs);
    return () => window.clearTimeout(timer);
  }, [serialized, errorCorrection]);

  const encoded =
    serialized.kind === "valid" &&
    settled.kind === "preview" &&
    settled.payload === serialized.value
      ? settled.encoded
      : null;
  const payload =
    serialized.kind === "valid" &&
    settled.kind === "preview" &&
    settled.payload === serialized.value
      ? settled.payload
      : null;
  const canExport =
    serialized.kind === "valid" &&
    settled.kind === "preview" &&
    settled.payload === serialized.value;
  const errorMessage =
    serialized.kind === "invalid"
      ? serialized.message
      : serialized.kind === "valid" && settled.kind === "error"
        ? settled.message
        : null;
  const errorField =
    serialized.kind === "invalid" ? serialized.field : undefined;
  const currentExportKey = [
    payload ?? "",
    foreground,
    background,
    moduleStyle,
    cornerStyle,
    String(finderRadius),
    String(quietZoneModules),
    String(exportSize),
    logo ? `${logo.width}x${logo.height}:${logo.bytes.byteLength}` : "",
    String(logoSideRatio),
    String(logoCornerRadius),
  ].join("|");
  const visibleExportNotice =
    exportNotice && exportedKey === currentExportKey ? exportNotice : null;
  const status: GeneratorStatus =
    serialized.kind === "empty"
      ? "empty"
      : errorMessage
        ? "invalid"
        : canExport && visibleExportNotice
          ? "exported"
          : canExport
            ? "preview"
            : "editing";

  const logoModules = encoded
    ? logoModuleSize(encoded.moduleCount, logoSideRatio)
    : 0;

  const warnings = useMemo(() => {
    const layout =
      logo && encoded
        ? layoutCenterLogo({
            moduleCount: encoded.moduleCount,
            quietZoneModules,
            logoBoxModules: logoModules,
            imageWidth: logo.width,
            imageHeight: logo.height,
            cornerRadius: logoCornerRadius,
          })
        : null;
    return evaluateCompatibilityWarnings({
      foreground,
      background,
      quietZoneModules,
      logo:
        logo && encoded && layout
          ? {
              widthModules: layout.pad.width,
              heightModules: layout.pad.height,
              moduleCount: encoded.moduleCount,
            }
          : undefined,
    });
  }, [
    background,
    encoded,
    foreground,
    logo,
    logoCornerRadius,
    logoModules,
    quietZoneModules,
  ]);

  async function addLogo(file: File): Promise<void> {
    const job = logoJobs.current.next();
    setLogoBusy(true);
    setLogoError(null);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const { processLogoBytes } = await import("@/lib/images/process");
      const result = await processLogoBytes(bytes, {
        filename: file.name,
        mediaType: file.type,
      });
      if (!logoJobs.current.isCurrent(job)) {
        return;
      }
      if (!result.ok) {
        setLogoError(result.error.message);
        return;
      }
      if (!logo) {
        setEcBeforeLogo(errorCorrection);
      }
      setLogo(result.value);
      if (errorCorrection !== GENERATOR_DEFAULTS.errorCorrectionWithLogo) {
        setErrorCorrection(GENERATOR_DEFAULTS.errorCorrectionWithLogo);
        setRaisedEcForLogo(true);
        setLogoNotice(
          "Error correction was raised to H because a logo was added. This is a proposed default, not a scan guarantee.",
        );
      } else {
        setLogoNotice(
          "Error correction is already H, the proposed default when a logo is added. This is not a scan guarantee.",
        );
      }
    } catch {
      if (!logoJobs.current.isCurrent(job)) {
        return;
      }
      setLogoError("The logo could not be checked in this browser.");
    } finally {
      if (logoJobs.current.isCurrent(job)) {
        setLogoBusy(false);
      }
    }
  }

  function removeLogo(): void {
    logoJobs.current.next();
    setLogoBusy(false);
    setLogo(null);
    setLogoError(null);
    if (
      raisedEcForLogo &&
      errorCorrection === GENERATOR_DEFAULTS.errorCorrectionWithLogo
    ) {
      setErrorCorrection(ecBeforeLogo);
    }
    setRaisedEcForLogo(false);
    setLogoNotice(null);
  }

  function changeType(type: PayloadType): void {
    jobs.current.next();
    setForm(emptyForm(type));
    setSettled({ kind: "empty" });
    removeLogo();
    setExportError(null);
    setExportNotice(null);
    setExportedKey(null);
    setFocusEpoch((epoch) => epoch + 1);
  }

  function reset(): void {
    jobs.current.next();
    logoJobs.current.next();
    setForm(emptyForm("url"));
    setForeground(GENERATOR_DEFAULTS.foreground);
    setBackground(GENERATOR_DEFAULTS.background);
    setModuleStyle(GENERATOR_DEFAULTS.moduleStyle);
    setCornerStyle(GENERATOR_DEFAULTS.cornerStyle);
    setFinderRadiusState(GENERATOR_DEFAULTS.finderRadius);
    setQuietZoneModules(GENERATOR_DEFAULTS.quietZoneModules);
    setErrorCorrection(GENERATOR_DEFAULTS.errorCorrection);
    setExportSize(GENERATOR_DEFAULTS.exportSize);
    setLogo(null);
    setLogoBusy(false);
    setLogoNotice(null);
    setLogoError(null);
    setLogoSideRatio(GENERATOR_DEFAULTS.logoSideRatio);
    setLogoCornerRadiusState(GENERATOR_DEFAULTS.logoCornerRadius);
    setEcBeforeLogo(GENERATOR_DEFAULTS.errorCorrection);
    setRaisedEcForLogo(false);
    setCustomizeOpen(false);
    setExportError(null);
    setExportNotice(null);
    setExportedKey(null);
    setSettled({ kind: "empty" });
    setFocusEpoch((epoch) => epoch + 1);
  }

  function setQuietZone(value: number): void {
    const requested = Number.isFinite(value)
      ? Math.floor(value)
      : RECOMMENDED_QUIET_ZONE_MODULES;
    const resolved = resolveQuietZone(requested);
    setQuietZoneModules(
      resolved.ok ? resolved.value : RECOMMENDED_QUIET_ZONE_MODULES,
    );
  }

  async function downloadPng(): Promise<void> {
    if (!canExport || !encoded) {
      return;
    }
    setExportError(null);
    setExportNotice(null);
    setExportedKey(null);
    const canvas = document.createElement("canvas");
    canvas.width = exportSize;
    canvas.height = exportSize;
    const context = canvas.getContext("2d");
    if (!context) {
      setExportError("The PNG could not be created in this browser.");
      return;
    }
    paintQr(context, {
      modules: encoded.modules,
      quietZoneModules,
      foreground,
      background,
      moduleStyle,
      cornerStyle,
      finderRadius,
      pixelSize: exportSize,
      hideLogo: logoHideRect(
        logo
          ? {
              moduleCount: encoded.moduleCount,
              quietZoneModules,
              logoBoxModules: logoModules,
              imageWidth: logo.width,
              imageHeight: logo.height,
            }
          : null,
      ),
    });
    if (logo) {
      await paintLogo(context, {
        pngBytes: logo.bytes,
        moduleCount: encoded.moduleCount,
        quietZoneModules,
        logoModules,
        pixelSize: exportSize,
        background,
        imageWidth: logo.width,
        imageHeight: logo.height,
        cornerRadius: logoCornerRadius,
      });
    }
    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/png");
    });
    if (!blob) {
      setExportError("The PNG could not be created in this browser.");
      return;
    }
    downloadBlob(blob, "qr-generator.png");
    setExportedKey(currentExportKey);
    setExportNotice("Downloaded qr-generator.png.");
  }

  function downloadSvg(): void {
    if (!canExport || !encoded) {
      return;
    }
    setExportError(null);
    setExportNotice(null);
    setExportedKey(null);
    const svg = serializeRestrictedSvg({
      modules: encoded.modules,
      quietZoneModules,
      foreground,
      background,
      moduleStyle,
      cornerStyle,
      finderRadius,
      logo: logo
        ? {
            pngBytes: logo.bytes,
            widthModules: logoModules,
            heightModules: logoModules,
            imageWidth: logo.width,
            imageHeight: logo.height,
            cornerRadius: logoCornerRadius,
          }
        : undefined,
    });
    if (!svg.ok) {
      setExportError(svg.error.message);
      return;
    }
    downloadBlob(
      new Blob([svg.value], { type: "image/svg+xml;charset=utf-8" }),
      "qr-generator.svg",
    );
    setExportedKey(currentExportKey);
    setExportNotice("Downloaded qr-generator.svg.");
  }

  return {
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
    setFinderRadius: (value: number) => {
      setFinderRadiusState(clampUnit(value, GENERATOR_DEFAULTS.finderRadius));
    },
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
    setLogoSideRatio: (value: number) => {
      const next = Number.isFinite(value) ? value : GENERATOR_DEFAULTS.logoSideRatio;
      setLogoSideRatio(
        Math.min(
          GENERATOR_DEFAULTS.maxLogoSideRatio,
          Math.max(GENERATOR_DEFAULTS.minLogoSideRatio, next),
        ),
      );
    },
    logoCornerRadius,
    setLogoCornerRadius: (value: number) => {
      setLogoCornerRadiusState(
        clampUnit(value, GENERATOR_DEFAULTS.logoCornerRadius),
      );
    },
    addLogo,
    removeLogo,
    customizeOpen,
    setCustomizeOpen,
    status,
    errorMessage,
    errorField,
    encoded,
    payload,
    logoModules,
    warnings,
    canExport,
    exportError,
    exportNotice: visibleExportNotice,
    downloadPng,
    downloadSvg,
    focusEpoch,
  };
}
