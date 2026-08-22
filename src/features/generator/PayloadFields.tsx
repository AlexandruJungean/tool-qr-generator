import type { Dispatch, Ref, SetStateAction } from "react";
import { TextAreaField, TextField } from "./Field";
import type { GeneratorForm } from "./form";

export function PayloadFields({
  form,
  setForm,
  errorMessage,
  errorField,
  inputRef,
}: {
  form: GeneratorForm;
  setForm: Dispatch<SetStateAction<GeneratorForm>>;
  errorMessage: string | null;
  errorField?: string;
  inputRef: Ref<HTMLInputElement | HTMLTextAreaElement>;
}) {
  const patch = (update: Partial<GeneratorForm>) => {
    setForm((current) => ({ ...current, ...update }));
  };
  const errorFor = (field: string, primary = false) => {
    if (!errorMessage) {
      return null;
    }
    if (errorField) {
      return errorField === field ? errorMessage : null;
    }
    return primary ? errorMessage : null;
  };

  switch (form.type) {
    case "url":
      return (
        <TextField
          id="payload-url"
          label="URL"
          ref={inputRef as Ref<HTMLInputElement>}
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="https://example.com"
          value={form.url}
          onChange={(event) => patch({ url: event.target.value })}
          error={errorFor("url", true)}
          hint="Requires an explicit http:// or https:// scheme."
        />
      );
    case "text":
      return (
        <TextAreaField
          id="payload-text"
          label="Text"
          ref={inputRef as Ref<HTMLTextAreaElement>}
          value={form.text}
          onChange={(event) => patch({ text: event.target.value })}
          error={errorFor("text", true)}
        />
      );
    case "email":
      return (
        <div className="space-y-4">
          <TextField
            id="payload-email-to"
            label="Recipient"
            type="email"
            ref={inputRef as Ref<HTMLInputElement>}
            value={form.emailTo}
            onChange={(event) => patch({ emailTo: event.target.value })}
            error={errorFor("emailTo", true)}
          />
          <TextField
            id="payload-email-subject"
            label="Subject"
            value={form.emailSubject}
            onChange={(event) => patch({ emailSubject: event.target.value })}
          />
          <TextAreaField
            id="payload-email-body"
            label="Body"
            value={form.emailBody}
            onChange={(event) => patch({ emailBody: event.target.value })}
          />
        </div>
      );
    case "phone":
      return (
        <div className="space-y-4">
          <TextField
            id="payload-phone"
            label="Phone number"
            ref={inputRef as Ref<HTMLInputElement>}
            value={form.phoneNumber}
            onChange={(event) => patch({ phoneNumber: event.target.value })}
            error={errorFor("phoneNumber", true)}
            hint="Prefer a global number starting with +."
          />
          <TextField
            id="payload-phone-context"
            label="Phone context"
            value={form.phoneContext}
            onChange={(event) => patch({ phoneContext: event.target.value })}
            error={errorFor("phoneContext")}
            hint="Required for local numbers. Ignored for global +numbers."
          />
        </div>
      );
    case "sms":
      return (
        <div className="space-y-4">
          <TextField
            id="payload-sms"
            label="Recipients"
            ref={inputRef as Ref<HTMLInputElement>}
            value={form.smsRecipients}
            onChange={(event) => patch({ smsRecipients: event.target.value })}
            error={errorFor("smsRecipients", true)}
            hint="Use a global +number, or add phone-context for a local number. Separate multiple numbers with commas."
          />
          <TextField
            id="payload-sms-context"
            label="Phone context"
            value={form.phoneContext}
            onChange={(event) => patch({ phoneContext: event.target.value })}
            error={errorFor("phoneContext")}
          />
          <TextAreaField
            id="payload-sms-body"
            label="Message"
            value={form.smsBody}
            onChange={(event) => patch({ smsBody: event.target.value })}
            error={errorFor("smsBody")}
          />
        </div>
      );
    case "wifi":
      return (
        <div className="space-y-4">
          <TextField
            id="payload-wifi-ssid"
            label="Network name"
            ref={inputRef as Ref<HTMLInputElement>}
            value={form.wifiSsid}
            onChange={(event) => patch({ wifiSsid: event.target.value })}
            error={errorFor("wifiSsid", true)}
          />
          <FieldSelect
            id="payload-wifi-auth"
            label="Authentication"
            value={form.wifiAuth}
            onChange={(value) =>
              patch({
                wifiAuth: value as GeneratorForm["wifiAuth"],
                wifiPassword: value === "nopass" ? "" : form.wifiPassword,
              })
            }
            options={[
              { value: "WPA", label: "WPA" },
              { value: "WEP", label: "WEP" },
              { value: "nopass", label: "No password" },
            ]}
          />
          {form.wifiAuth !== "nopass" ? (
            <TextField
              id="payload-wifi-password"
              label="Password"
              type="text"
              autoComplete="off"
              value={form.wifiPassword}
              onChange={(event) => patch({ wifiPassword: event.target.value })}
              error={errorFor("wifiPassword")}
              hint="Shown so you can check it. Nothing is uploaded."
            />
          ) : null}
          <details className="rounded-lg bg-white/[0.03] p-3">
            <summary className="cursor-pointer text-sm font-semibold">
              Optional Wi-Fi fields
            </summary>
            <label className="mt-3 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.wifiHidden}
                onChange={(event) => patch({ wifiHidden: event.target.checked })}
              />
              Hidden network
            </label>
          </details>
        </div>
      );
    case "vcard":
      return (
        <div className="space-y-4">
          <TextField
            id="payload-vcard-fn"
            label="Formatted name"
            ref={inputRef as Ref<HTMLInputElement>}
            value={form.vcardFn}
            onChange={(event) => patch({ vcardFn: event.target.value })}
            error={errorFor("vcardFn", true)}
          />
          <details className="rounded-lg bg-white/[0.03] p-3">
            <summary className="cursor-pointer text-sm font-semibold">
              Optional vCard fields
            </summary>
            <div className="mt-3 space-y-3">
              <TextField
                id="payload-vcard-given"
                label="Given name"
                value={form.vcardGiven}
                onChange={(event) => patch({ vcardGiven: event.target.value })}
              />
              <TextField
                id="payload-vcard-family"
                label="Family name"
                value={form.vcardFamily}
                onChange={(event) => patch({ vcardFamily: event.target.value })}
              />
              <TextField
                id="payload-vcard-org"
                label="Organization"
                value={form.vcardOrg}
                onChange={(event) => patch({ vcardOrg: event.target.value })}
              />
              <TextField
                id="payload-vcard-title"
                label="Title"
                value={form.vcardTitle}
                onChange={(event) => patch({ vcardTitle: event.target.value })}
              />
              <TextField
                id="payload-vcard-tel"
                label="Telephone"
                value={form.vcardTel}
                onChange={(event) => patch({ vcardTel: event.target.value })}
              />
              <TextField
                id="payload-vcard-email"
                label="Email"
                type="email"
                value={form.vcardEmail}
                onChange={(event) => patch({ vcardEmail: event.target.value })}
              />
              <TextField
                id="payload-vcard-url"
                label="URL"
                value={form.vcardUrl}
                onChange={(event) => patch({ vcardUrl: event.target.value })}
              />
              <TextField
                id="payload-vcard-street"
                label="Street"
                value={form.vcardStreet}
                onChange={(event) => patch({ vcardStreet: event.target.value })}
              />
              <TextField
                id="payload-vcard-locality"
                label="City"
                value={form.vcardLocality}
                onChange={(event) => patch({ vcardLocality: event.target.value })}
              />
              <TextField
                id="payload-vcard-region"
                label="Region"
                value={form.vcardRegion}
                onChange={(event) => patch({ vcardRegion: event.target.value })}
              />
              <TextField
                id="payload-vcard-postal"
                label="Postal code"
                value={form.vcardPostal}
                onChange={(event) => patch({ vcardPostal: event.target.value })}
              />
              <TextField
                id="payload-vcard-country"
                label="Country"
                value={form.vcardCountry}
                onChange={(event) => patch({ vcardCountry: event.target.value })}
              />
              <TextAreaField
                id="payload-vcard-note"
                label="Note"
                value={form.vcardNote}
                onChange={(event) => patch({ vcardNote: event.target.value })}
              />
            </div>
          </details>
        </div>
      );
    default:
      return null;
  }
}

function FieldSelect({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-text">
        {label}
      </label>
      <select
        id={id}
        className="mt-1 w-full rounded-lg border border-white/[0.06] bg-background-deep px-3 py-2 text-sm"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
