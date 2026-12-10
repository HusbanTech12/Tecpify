import fs from "fs";

let html = fs.readFileSync("scripts/qwen-body.html", "utf8");

// Remove HTML comments
html = html.replace(/<!--[\s\S]*?-->/g, "");

// Asset path fixes
html = html
  .replace(/src="tecify-logo\.png"/g, 'src="/brand/tecpify-logo.png"')
  .replace(/src="assets\//g, 'src="/assets/');

// Remove inline onerror handlers (handled in React)
html = html.replace(/\s+onerror="[^"]*"/g, "");

// Convert void tags that need self-closing in JSX
html = html.replace(/<(img|input|br|hr|meta|link|source|area|col|embed|path|circle|rect|line|polyline|polygon|ellipse|stop|use)([^>]*?)(?<!\/)>/gi, (m, tag, attrs) => {
  if (attrs.trimEnd().endsWith("/")) return m;
  return `<${tag}${attrs} />`;
});

// Boolean / numeric style attributes that are common
const attrMap = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  readonly: "readOnly",
  maxlength: "maxLength",
  minlength: "minLength",
  novalidate: "noValidate",
  autocomplete: "autoComplete",
  autofocus: "autoFocus",
  playsinline: "playsInline",
  autoplay: "autoPlay",
  crossorigin: "crossOrigin",
  frameborder: "frameBorder",
  allowfullscreen: "allowFullScreen",
  colspan: "colSpan",
  rowspan: "rowSpan",
  cellpadding: "cellPadding",
  cellspacing: "cellSpacing",
  usemap: "useMap",
  enctype: "encType",
  acceptcharset: "acceptCharset",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stroke-dasharray": "strokeDasharray",
  "stroke-dashoffset": "strokeDashoffset",
  "stroke-opacity": "strokeOpacity",
  "fill-opacity": "fillOpacity",
  "fill-rule": "fillRule",
  "clip-path": "clipPath",
  "clip-rule": "clipRule",
  "font-family": "fontFamily",
  "font-size": "fontSize",
  "font-weight": "fontWeight",
  "letter-spacing": "letterSpacing",
  "stop-color": "stopColor",
  "stop-opacity": "stopOpacity",
  "stroke-miterlimit": "strokeMiterlimit",
  "xlink:href": "xlinkHref",
  "xml:space": "xmlSpace",
  "aria-hidden": "aria-hidden",
  "aria-label": "aria-label",
  "aria-expanded": "aria-expanded",
  "aria-controls": "aria-controls",
  "aria-labelledby": "aria-labelledby",
  "aria-roledescription": "aria-roledescription",
  "aria-live": "aria-live",
  "aria-current": "aria-current",
};

function convertAttrs(attrs) {
  return attrs.replace(/([a-zA-Z_:][\w:.-]*)(\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/g, (full, name, eqVal) => {
    const lower = name.toLowerCase();
    const mapped = attrMap[lower] || attrMap[name] || name;
    // Keep data-* and aria-* as-is (except mapped ones)
    let outName = mapped;
    if (lower.startsWith("data-") || (lower.startsWith("aria-") && !attrMap[lower])) {
      outName = name;
    }
    if (!eqVal) {
      // boolean attribute
      if (["checked", "disabled", "selected", "required", "multiple", "muted", "loop", "autoPlay", "playsInline", "noValidate", "readOnly"].includes(outName) || lower === "muted" || lower === "loop" || lower === "required" || lower === "novalidate" || lower === "playsinline" || lower === "autoplay") {
        const boolName = attrMap[lower] || outName;
        return `${boolName}`;
      }
      return outName;
    }
    let value = eqVal.replace(/^\s*=\s*/, "");
    // Convert style="..." to style={{...}} roughly - keep as string via style object is hard; use dangerously? Better convert to React style for simple cases
    if (outName === "style" || lower === "style") {
      const raw = value.slice(1, -1);
      const obj = raw
        .split(";")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((pair) => {
          const i = pair.indexOf(":");
          if (i < 0) return null;
          let k = pair.slice(0, i).trim();
          let v = pair.slice(i + 1).trim();
          k = k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
          if (k === "clipPath") {
            // ok
          }
          // Quote values that aren't pure numbers
          const num = /^-?\d+(\.\d+)?(px|em|rem|%|vh|vw|svh)?$/.test(v) && !v.includes(" ") && !v.includes("(");
          if (num && /px$/.test(v)) {
            v = parseFloat(v);
            return `${k}: ${v}`;
          }
          return `${k}: ${JSON.stringify(v)}`;
        })
        .filter(Boolean)
        .join(", ");
      return `style={{ ${obj} }}`;
    }
    // selected on option with empty - keep
    if ((outName === "strokeWidth" || outName === "opacity" || outName === "tabIndex") && /^["']?\d+(\.\d+)?["']?$/.test(value)) {
      const n = value.replace(/['"]/g, "");
      return `${outName}={${n}}`;
    }
    // Convert class already handled
    if (lower === "class") return `className=${value}`;
    if (lower === "for") return `htmlFor=${value}`;
    return `${outName}=${value}`;
  });
}

html = html.replace(/<([a-zA-Z][\w:-]*)(\s[^>]*?)?\s*(\/?)\>/g, (full, tag, attrs = "", self) => {
  // Don't touch closing tags
  if (full.startsWith("</")) return full;
  const converted = convertAttrs(attrs);
  return `<${tag}${converted}${self ? " /" : ""}>`;
});

// Fix closing tags that got mangled - none should
// Fix &amp; etc already fine in JSX text
// Fix selected disabled on options - need selected={true}
html = html.replace(/\sselected(\s|>|\/)/g, " defaultValuePLACEHOLDER$1"); // handle separately

// Actually options with selected - in React controlled forms we use defaultValue on select
// Leave selected as defaultSelected
html = html.replace(/\sdefaultValuePLACEHOLDER/g, " defaultSelected");

// Fix double spaces
html = html.replace(/<([a-zA-Z][\w]*)\s{2,}/g, "<$1 ");

const component = `"use client";

/**
 * Qwen design markup — structural port of the reference HTML.
 * Interactions are initialized by SiteRuntime.
 */
export function QwenMarkup() {
  return (
    <>
${html
  .split("\n")
  .map((line) => "      " + line)
  .join("\n")}
    </>
  );
}
`;

fs.mkdirSync("src/components/qwen", { recursive: true });
fs.writeFileSync("src/components/qwen/QwenMarkup.tsx", component);
console.log("Wrote QwenMarkup.tsx", component.length);
