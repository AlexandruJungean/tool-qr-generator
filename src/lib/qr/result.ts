export type SerializeError = {
  code: string;
  message: string;
};

export type SerializeResult =
  | { ok: true; value: string }
  | { ok: false; error: SerializeError };

export function ok(value: string): SerializeResult {
  return { ok: true, value };
}

export function fail(code: string, message: string): SerializeResult {
  return { ok: false, error: { code, message } };
}
