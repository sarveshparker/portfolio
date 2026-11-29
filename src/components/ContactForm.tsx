"use client";

import { useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "mailto" }
  | { kind: "error"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
  else if (f.message.length > 4000) e.message = "Please keep your message under 4000 characters.";
  return e;
}

/**
 * Sends messages through Web3Forms (https://web3forms.com) when
 * NEXT_PUBLIC_WEB3FORMS_KEY is set. Without a key it opens the visitor's
 * email app with the message pre-filled — and says so honestly.
 */
export default function ContactForm({ to }: { to: string }) {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  const [fields, setFields] = useState<Fields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const update = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    // Honeypot — real people never fill this hidden field.
    if ((form.elements.namedItem("botcheck") as HTMLInputElement)?.checked) return;

    if (!accessKey) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${fields.name.trim()}`);
      const body = encodeURIComponent(`${fields.message.trim()}\n\n— ${fields.name.trim()} (${fields.email.trim()})`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      setStatus({ kind: "mailto" });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio enquiry from ${fields.name.trim()}`,
          from_name: "Portfolio website",
          name: fields.name.trim(),
          email: fields.email.trim(),
          message: fields.message.trim(),
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (res.ok && data?.success) {
        setStatus({ kind: "sent" });
        setFields({ name: "", email: "", message: "" });
      } else {
        setStatus({
          kind: "error",
          message: data?.message || "The message couldn't be sent. Please try again or email me directly.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "Network error — the message wasn't sent. Please check your connection or email me directly.",
      });
    }
  }

  const inputBase =
    "mt-2 block w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-lg text-ink placeholder:text-muted/60 focus:outline-none focus-visible:outline-none transition-colors";
  const border = (k: keyof Fields) => (errors[k] ? "border-danger" : "border-rule focus:border-ink");

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8" aria-describedby="form-status">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {(["name", "email"] as const).map((k) => (
        <div key={k}>
          <label htmlFor={k} className="t-label text-muted">
            {k === "name" ? "Your name" : "Your email"}
          </label>
          <input
            id={k}
            name={k}
            type={k === "email" ? "email" : "text"}
            autoComplete={k}
            value={fields[k]}
            onChange={update(k)}
            aria-invalid={!!errors[k]}
            aria-describedby={errors[k] ? `${k}-error` : undefined}
            className={`${inputBase} ${border(k)}`}
            placeholder={k === "name" ? "Jane Doe" : "jane@company.com"}
          />
          {errors[k] && (
            <p id={`${k}-error`} className="mt-2 text-sm text-danger">
              {errors[k]}
            </p>
          )}
        </div>
      ))}

      <div>
        <label htmlFor="message" className="t-label text-muted">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={update("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputBase} ${border("message")} resize-y`}
          placeholder="Tell me about the internship or idea…"
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm text-danger">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="btn btn-primary disabled:opacity-60" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? (
            <>
              Sending <LoaderCircle className="size-4 animate-spin" aria-hidden />
            </>
          ) : (
            <>
              {accessKey ? "Send message" : "Write email"} <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
            </>
          )}
        </button>
        {!accessKey && (
          <p className="text-sm text-muted">Opens your email app with this message ready to send.</p>
        )}
      </div>

      <div id="form-status" role="status" aria-live="polite" className="min-h-6 text-[0.9375rem]">
        {status.kind === "sent" && <p className="text-ink">Thank you — your message was delivered. I&rsquo;ll reply soon.</p>}
        {status.kind === "mailto" && (
          <p className="text-muted">
            Your email app should now be open with the message drafted — press send there. Nothing opened? Email me at{" "}
            <a href={`mailto:${to}`} className="link-draw text-ink">
              {to}
            </a>
            .
          </p>
        )}
        {status.kind === "error" && <p className="text-danger">{status.message}</p>}
      </div>
    </form>
  );
}
