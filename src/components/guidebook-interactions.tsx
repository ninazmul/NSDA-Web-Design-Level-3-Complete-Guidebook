"use client";

import { useEffect } from "react";

export function GuidebookInteractions() {
  useEffect(() => {
    // The legacy file is a browser-only IIFE and intentionally has no exports.
    // @ts-expect-error Import it for its DOM event setup after the page hydrates.
    void import("../../script.js");
  }, []);

  return null;
}
