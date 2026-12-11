export type SiteTheme = "dark" | "light";

export const THEME_STORAGE_KEY = "tecpify-theme";

export function getStoredTheme(): SiteTheme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function resolveTheme(preferred?: SiteTheme | null): SiteTheme {
  if (preferred === "light" || preferred === "dark") return preferred;
  return "dark";
}

export function applyTheme(theme: SiteTheme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#F7F4EE" : "#050505");

  document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((btn) => {
    const next = theme === "dark" ? "light" : "dark";
    btn.setAttribute("aria-label", `Switch to ${next} theme`);
    btn.setAttribute("title", `Switch to ${next} theme`);
  });
}

export function setTheme(theme: SiteTheme) {
  applyTheme(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* ignore quota / private mode */
  }
}

export function toggleTheme(): SiteTheme {
  const current = (document.documentElement.getAttribute("data-theme") as SiteTheme) || "dark";
  const next: SiteTheme = current === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
}

/** Inline boot script — keeps first paint aligned with saved preference. */
export const THEME_BOOT_SCRIPT = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark")t="dark";document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;
