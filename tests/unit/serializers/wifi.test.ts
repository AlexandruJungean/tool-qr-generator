import { describe, expect, it } from "vitest";
import { serializeWifi } from "@/lib/qr/serialize-wifi";

describe("serializeWifi", () => {
  it("emits the ZXing WIFI dialect with T, S, P, H order and terminal ;;", () => {
    expect(
      serializeWifi({
        ssid: "mynetwork",
        authentication: "WPA",
        password: "mypass",
      }),
    ).toEqual({
      ok: true,
      value: "WIFI:T:WPA;S:mynetwork;P:mypass;;",
    });
    expect(
      serializeWifi({
        ssid: "mynetwork",
        authentication: "WPA",
        password: "mypass",
        hidden: true,
      }),
    ).toEqual({
      ok: true,
      value: "WIFI:T:WPA;S:mynetwork;P:mypass;H:true;;",
    });
    expect(
      serializeWifi({
        ssid: "open",
        authentication: "nopass",
      }),
    ).toEqual({
      ok: true,
      value: "WIFI:T:nopass;S:open;;",
    });
  });

  it("escapes backslash, semicolon, comma, quote, and colon independently", () => {
    expect(
      serializeWifi({
        ssid: "foo\\bar",
        authentication: "WPA",
        password: "x",
      }),
    ).toEqual({ ok: true, value: "WIFI:T:WPA;S:foo\\\\bar;P:x;;" });
    expect(
      serializeWifi({
        ssid: "foo;bar",
        authentication: "WPA",
        password: "x",
      }),
    ).toEqual({ ok: true, value: "WIFI:T:WPA;S:foo\\;bar;P:x;;" });
    expect(
      serializeWifi({
        ssid: "foo,bar",
        authentication: "WPA",
        password: "x",
      }),
    ).toEqual({ ok: true, value: "WIFI:T:WPA;S:foo\\,bar;P:x;;" });
    expect(
      serializeWifi({
        ssid: 'foo"bar',
        authentication: "WPA",
        password: "x",
      }),
    ).toEqual({ ok: true, value: 'WIFI:T:WPA;S:foo\\"bar;P:x;;' });
    expect(
      serializeWifi({
        ssid: "foo:bar",
        authentication: "WPA",
        password: "x",
      }),
    ).toEqual({ ok: true, value: "WIFI:T:WPA;S:foo\\:bar;P:x;;" });
  });

  it("normalizes SSID to NFC and rejects empty or oversized values", () => {
    expect(
      serializeWifi({
        ssid: "cafe\u0301",
        authentication: "nopass",
      }),
    ).toEqual({ ok: true, value: "WIFI:T:nopass;S:caf\u00e9;;" });
    expect(serializeWifi({ ssid: "", authentication: "nopass" }).ok).toBe(false);
    expect(
      serializeWifi({
        ssid: "a".repeat(33),
        authentication: "nopass",
      }).ok,
    ).toBe(false);
  });
});
