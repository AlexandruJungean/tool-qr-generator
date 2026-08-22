import { GENERATOR_DEFAULTS, clampUnit } from "./defaults";

export type LogoRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type LogoLayout = {
  image: LogoRect;
  pad: LogoRect;
  imageRadius: number;
  padRadius: number;
};

export function layoutCenterLogo(input: {
  moduleCount: number;
  quietZoneModules: number;
  logoBoxModules: number;
  imageWidth: number;
  imageHeight: number;
  padModules?: number;
  cornerRadius?: number;
}): LogoLayout {
  const box = Math.max(1, input.logoBoxModules);
  const padModules = Math.max(
    0,
    input.padModules ?? GENERATOR_DEFAULTS.logoPadModules,
  );
  const imageWidth = Math.max(1, input.imageWidth);
  const imageHeight = Math.max(1, input.imageHeight);
  const aspect = imageWidth / imageHeight;
  const width = aspect >= 1 ? box : box * aspect;
  const height = aspect >= 1 ? box / aspect : box;
  const origin =
    input.quietZoneModules + (input.moduleCount - box) / 2;
  const image = {
    x: origin + (box - width) / 2,
    y: origin + (box - height) / 2,
    width,
    height,
  };
  const pad = {
    x: image.x - padModules,
    y: image.y - padModules,
    width: image.width + padModules * 2,
    height: image.height + padModules * 2,
  };
  const tightness = clampUnit(input.cornerRadius ?? 0);
  return {
    image,
    pad,
    imageRadius: (Math.min(image.width, image.height) / 2) * tightness,
    padRadius: (Math.min(pad.width, pad.height) / 2) * tightness,
  };
}

export function logoHideRect(
  input:
    | {
        moduleCount: number;
        quietZoneModules: number;
        logoBoxModules: number;
        imageWidth: number;
        imageHeight: number;
        padModules?: number;
      }
    | null
    | undefined,
): LogoRect | null {
  if (!input) {
    return null;
  }
  return layoutCenterLogo(input).pad;
}
