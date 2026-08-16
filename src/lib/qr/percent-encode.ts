/** RFC 3986 UTF-8 percent-encoding used by mailto/sms query values. */
export function percentEncodeUtf8(value: string): string {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (char) =>
      `%${char.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`,
  );
}

const MAILTO_ADDR_SAFE = /[A-Za-z0-9\-._~!$'()*+=@]/;

export function percentEncodeMailtoAddr(value: string): string {
  return [...value]
    .map((char) => {
      if (MAILTO_ADDR_SAFE.test(char)) {
        return char;
      }
      return percentEncodeUtf8(char);
    })
    .join("");
}

export function crlfNormalize(value: string): string {
  return value.replace(/\r\n?|\n/g, "\r\n");
}
