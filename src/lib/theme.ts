export const THEME_STORAGE_KEY = "tecpify-theme";

export function applyDarkTheme() {
  const root = document.documentElement;
  root.setAttribute("data-theme", "dark");
  root.style.colorScheme = "dark";

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", "#050505");

  try {
    localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    /* ignore quota / private mode */
  }
}

/** Inline boot script — always paint the dark theme on first load. */
export const THEME_BOOT_SCRIPT = `(function(){try{document.documentElement.setAttribute("data-theme","dark");document.documentElement.style.colorScheme="dark";localStorage.removeItem(${JSON.stringify(THEME_STORAGE_KEY)});}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;
