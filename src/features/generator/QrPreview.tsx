"use client";

import { useEffect, useRef } from "react";
import type { CornerStyle, ModuleStyle } from "@/lib/qr/defaults";
import type { EncodedQr } from "@/lib/qr/encode";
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
  logo,
  logoModules,
}: {
  encoded: EncodedQr | null;
  status: GeneratorStatus;
  quietZoneModules: number;
  foreground: string;
  background: string;
  moduleStyle: ModuleStyle;
  cornerStyle: CornerStyle;
  logo: ProcessedLogo | null;
  logoModules: number;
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
      pixelSize: PREVIEW_PIXELS,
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
    foreground,
    logo,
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
