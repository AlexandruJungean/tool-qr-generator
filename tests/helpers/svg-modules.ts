const PATH_MODULE = /M(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)h(?:1v1h-1z|0)/g;
const RECT_MODULE = /<rect x="(-?\d+(?:\.\d+)?)" y="(-?\d+(?:\.\d+)?)" width="1" height="1"/g;
const FINDER_OUTER = /<rect x="(-?\d+(?:\.\d+)?)" y="(-?\d+(?:\.\d+)?)" width="7" height="7"/g;
const VIEWBOX = /viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/;

function finderCellIsDark(localX: number, localY: number): boolean {
  return (
    localX === 0 ||
    localY === 0 ||
    localX === 6 ||
    localY === 6 ||
    (localX >= 2 && localX <= 4 && localY >= 2 && localY <= 4)
  );
}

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
  for (const match of svg.matchAll(FINDER_OUTER)) {
    const originX = Number(match[1]);
    const originY = Number(match[2]);
    for (let localY = 0; localY < 7; localY += 1) {
      for (let localX = 0; localX < 7; localX += 1) {
        if (finderCellIsDark(localX, localY)) {
          dark.push({ x: originX + localX, y: originY + localY });
        }
      }
    }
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
