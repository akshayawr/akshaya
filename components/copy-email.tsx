"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useState } from "react";

type Status = "idle" | "copied" | "failed";

const labels: Record<Status, string> = {
  idle: "Copy email",
  copied: "Copied!",
  failed: "Select it above",
};

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="min-w-40 rounded-xl border border-line bg-surface px-5 py-3 font-semibold hover:border-current"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={status}
            className="block"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.12 }}
          >
            {labels[status]}
          </m.span>
        </AnimatePresence>
      </button>
      <span role="status" className="sr-only">
        {status === "copied" && "Email address copied"}
        {status === "failed" && "Could not copy. Select the address instead."}
      </span>
    </>
  );
}
