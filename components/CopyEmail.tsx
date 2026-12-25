"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Couldn't copy. Select the address instead.");
    }
  }

  return (
    <p className="flex flex-wrap items-center gap-3">
      <a href={`mailto:${email}`} className="link break-all">{email}</a>
      <button type="button" onClick={copy} className="rounded border border-field px-3 py-1 text-sm">
        Copy email
      </button>
      <span aria-live="polite" className="text-sm text-muted">{status}</span>
    </p>
  );
}
