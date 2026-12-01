"use client";

import { useEffect } from "react";

const SESSION_KEY = "pk-journey:visit-notified";

/**
 * Pings /api/notify-visit once per browser session so a single person
 * reading the page top to bottom produces one email, not one per reload.
 */
export function VisitNotifier() {
  useEffect(() => {
    let alreadySent = false;
    try {
      alreadySent = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      // Private mode or blocked storage: fall through and notify anyway.
    }

    if (alreadySent) return;

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Not fatal — worst case is a duplicate email.
    }

    const url = new URL(window.location.href);

    void fetch("/api/notify-visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        referrer: document.referrer,
        ref: url.searchParams.get("ref"),
        path: url.pathname,
      }),
    }).catch(() => {
      // A failed notification must never affect the visitor's experience.
    });
  }, []);

  return null;
}
