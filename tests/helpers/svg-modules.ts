const PATH_MODULE = /M(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)h1v1h-1z/g;
const RECT_MODULE = /<rect x="(-?\d+(?:\.\d+)?)" y="(-?\d+(?:\.\d+)?)" width="1" height="1"/g;
const VIEWBOX = /viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/;

export function parseModulesFromRestrictedSvg(svg: string): {
  modules: boolean[][];
  quietZoneModules: number;
  sizeModules: number;
} {
  if (/<script|foreignObject|on[a-z]+=/i.test(svg)) {
    throw new Error("SVG contains prohibited elements.");
  }

  const viewBox = VIEWBOX.exec(svg);
  const sizeModules = viewBox ? Number(viewBox[1]) : 0;
  const dark: Array<{ x: number; y: number }> = [];

  for (const match of svg.matchAll(PATH_MODULE)) {
    dark.push({ x: Number(match[1]), y: Number(match[2]) });
  }
  for (const match of svg.matchAll(RECT_MODULE)) {
    dark.push({ x: Number(match[1]), y: Number(match[2]) });
  }

  if (!sizeModules || dark.length === 0) {
    throw new Error("Restricted SVG did not contain recoverable QR modules.");
  }

  const quietZoneModules = Math.min(
    ...dark.map((cell) => Math.min(cell.x, cell.y)),
  );
  const moduleCount = sizeModules - quietZoneModules * 2;
  if (moduleCount < 21 || !Number.isInteger(moduleCount)) {
    throw new Error("Recovered SVG geometry is not a valid QR matrix.");
  }

  const modules = Array.from({ length: moduleCount }, () =>
    Array.from({ length: moduleCount }, () => false),
  );
  for (const cell of dark) {
    const x = cell.x - quietZoneModules;
    const y = cell.y - quietZoneModules;
    if (x >= 0 && y >= 0 && x < moduleCount && y < moduleCount) {
      modules[y]![x] = true;
    }
  }
  return { modules, quietZoneModules, sizeModules };
}
