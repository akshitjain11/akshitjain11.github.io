"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

/*
 * The theme already lives on `<html>`. The inline script in <head> stamps it
 * before first paint. So the DOM is the source of truth and this component
 * subscribes to it rather than keeping a second copy in state.
 *
 * `getServerSnapshot` returns null, which is what the server and the
 * hydration render both see, so the markup matches. React re-reads the real
 * value straight after hydration.
 */

let listeners: Array<() => void> = [];

function subscribe(onChange: () => void) {
  listeners.push(onChange);
  return () => {
    listeners = listeners.filter((listener) => listener !== onChange);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme | null {
  return null;
}

function setTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  try {
    window.localStorage.setItem("theme", next);
  } catch {
    // Private browsing or storage disabled: the choice just won't persist.
  }
  for (const listener of listeners) listener();
}

/** Bracket-style toggle, matching the other `[ ... ]` links on the site. */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const label =
    theme === null ? "theme" : theme === "dark" ? "light mode" : "dark mode";

  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="cursor-pointer text-[0.88rem] text-link underline hover:text-maroon"
    >
      [ {label} ]
    </button>
  );
}
