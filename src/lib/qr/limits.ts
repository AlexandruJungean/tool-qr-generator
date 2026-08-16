/** Centralized payload bounds. These are enforced by serializer tests. */
export const PAYLOAD_LIMITS = {
  maxTextUtf8Bytes: 2953,
  maxFieldUtf8Bytes: 1024,
  maxMailtoUtf8Bytes: 2953,
  maxVCardUtf8Bytes: 2953,
  maxWifiSsidBytes: 32,
  maxWifiPasswordBytes: 63,
} as const;
