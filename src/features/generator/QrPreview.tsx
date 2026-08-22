"use client";

import { useEffect, useRef } from "react";
import type { CornerStyle, ModuleStyle } from "@/lib/qr/defaults";
import type { EncodedQr } from "@/lib/qr/encode";
import { logoHideRect } from "@/lib/qr/logo-layout";
import { paintLogo, paintQr } from "@/lib/qr/render";
import type { ProcessedLogo } from "@/lib/images/process";
import type { GeneratorStatus } from "./useGenerator";

const PREVIEW_PIXELS = 360;

export function QrPreview({
  encoded,
  status,
  quietZoneModules,
  foreground,
  background,
  moduleStyle,
  cornerStyle,
  finderRadius,
  logo,
  logoModules,
  logoCornerRadius,
}: {
  encoded: EncodedQr | null;
  status: GeneratorStatus;
  quietZoneModules: number;
  foreground: string;
  background: string;
  moduleStyle: ModuleStyle;
  cornerStyle: CornerStyle;
  finderRadius: number;
  logo: ProcessedLogo | null;
  logoModules: number;
  logoCornerRadius: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !encoded) {
      return;
    }
    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }
    let cancelled = false;
    canvas.width = PREVIEW_PIXELS;
    canvas.height = PREVIEW_PIXELS;
    paintQr(context, {
      modules: encoded.modules,
      quietZoneModules,
      foreground,
      background,
      moduleStyle,
      cornerStyle,
      finderRadius,
      pixelSize: PREVIEW_PIXELS,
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
      void paintLogo(
        context,
        {
          pngBytes: logo.bytes,
          moduleCount: encoded.moduleCount,
          quietZoneModules,
          logoModules,
          pixelSize: PREVIEW_PIXELS,
          background,
          imageWidth: logo.width,
          imageHeight: logo.height,
          cornerRadius: logoCornerRadius,
        },
        () => cancelled,
      );
    }
    return () => {
      cancelled = true;
    };
  }, [
    background,
    cornerStyle,
    encoded,
    finderRadius,
    foreground,
    logo,
    logoCornerRadius,
    logoModules,
    moduleStyle,
    quietZoneModules,
  ]);

  if (!encoded) {
    return (
      <div
        className="flex aspect-square items-center justify-center bg-white text-center text-sm text-neutral-600"
        aria-live="polite"
      >
        {status === "invalid"
          ? "Export is disabled until the current input is valid."
          : status === "editing"
            ? "Updating the preview for the current input."
            : "A live preview appears when the payload is valid."}
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="mx-auto block h-auto w-full max-w-xs"
      role="img"
      aria-label="QR code preview"
      aria-busy={status === "editing"}
    />
  );
}
