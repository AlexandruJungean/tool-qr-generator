export function revokeObjectUrl(url: string | null | undefined): void {
  if (typeof url === "string" && url.startsWith("blob:") && typeof URL !== "undefined") {
    URL.revokeObjectURL(url);
  }
}
