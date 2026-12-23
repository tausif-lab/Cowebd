"use client";

import { useEffect, useState } from "react";

// Shows a fixed year during prerender, then switches to the real current year in the browser.
// This avoids calling new Date() while Next.js prerenders the page.
export default function CurrentYear() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}