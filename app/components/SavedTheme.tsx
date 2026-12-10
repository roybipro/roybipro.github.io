"use client";

import { useEffect } from "react";

// Applies the theme chosen on the home page to the standalone project pages.
export default function SavedTheme() {
  useEffect(() => {
    const isLight = window.localStorage.getItem("portfolio-theme") === "light";
    document.body.classList.toggle("light-theme", isLight);
  }, []);
  return null;
}
