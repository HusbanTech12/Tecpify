import fs from "fs";

const html = fs.readFileSync("Qwen_html_20261210_on0vp9rfc.html", "utf8");

const cssMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (!cssMatch) throw new Error("CSS not found");
fs.mkdirSync("src/styles", { recursive: true });
fs.writeFileSync("src/styles/qwen-theme.css", cssMatch[1]);
console.log("Wrote CSS", cssMatch[1].length);

const bodyStart = html.indexOf("<body");
const bodyOpenEnd = html.indexOf(">", bodyStart) + 1;
const scriptMarker = html.indexOf('<script src="https://cdn.jsdelivr.net/npm/gsap');
const bodyInner = html.slice(bodyOpenEnd, scriptMarker).trim();
fs.writeFileSync("scripts/qwen-body.html", bodyInner);
console.log("Wrote body", bodyInner.length);

const inlineStart = html.lastIndexOf("<script>\n(function(){");
const inlineEnd = html.lastIndexOf("</script>");
const script = html.slice(inlineStart + "<script>\n".length, inlineEnd).trim();
fs.writeFileSync("scripts/qwen-raw.js", script);
console.log("Wrote JS", script.length);
