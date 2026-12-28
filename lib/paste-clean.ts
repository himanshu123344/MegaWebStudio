/**
 * Cleans HTML pasted from Word, Google Docs or web pages before the editor reads it (browser only).
 * Keeps structure (headings, lists, tables, links, images) and bold / italic / underline, which Docs and Word
 * write as inline styles; drops fonts, colours, sizes, classes, comments and Office-only tags.
 */
const DROP = "style, meta, link, script, title, xml, o\\:p, w\\:sdt, colgroup, col";
const BLOCKS = new Set(["P", "H1", "H2", "H3", "H4", "H5", "H6", "TD", "TH", "LI"]);

export function cleanPastedHtml(html: string): string {
  if (typeof DOMParser === "undefined") return html;
  const doc = new DOMParser().parseFromString(html.replace(/<!--[\s\S]*?-->/g, ""), "text/html");
  const body = doc.body;
  body.querySelectorAll(DROP).forEach((n) => n.remove());

  // Google Docs wraps the whole paste in <b style="font-weight:normal" id="docs-internal-guid-…">.
  body.querySelectorAll('b[id^="docs-internal-guid"]').forEach((b) => b.replaceWith(...Array.from(b.childNodes)));

  // Inline styles that mean bold, italic or underline become real tags; everything else in style is dropped.
  body.querySelectorAll<HTMLElement>("[style]").forEach((el) => {
    const st = el.style;
    const weight = st.fontWeight;
    const bold = weight === "bold" || weight === "bolder" || Number(weight) >= 600;
    const notBold = weight === "normal" || (Number(weight) > 0 && Number(weight) < 600);
    const italic = st.fontStyle === "italic";
    const underline = /underline/.test(st.textDecoration || st.textDecorationLine);
    const align = BLOCKS.has(el.tagName) && /^(center|right|justify)$/.test(st.textAlign) ? st.textAlign : "";
    el.removeAttribute("style");
    if (align) el.style.textAlign = align;
    // A heading or <strong> that Docs marks as not bold stays as it is: the tag decides.
    let wrap: string[] = [];
    if (bold && !/^(B|STRONG|H[1-6]|TH)$/.test(el.tagName)) wrap.push("strong");
    if (italic && !/^(I|EM)$/.test(el.tagName)) wrap.push("em");
    if (underline && el.tagName !== "U" && el.tagName !== "A") wrap.push("u");
    if (notBold && /^(B|STRONG)$/.test(el.tagName)) wrap = wrap.filter((t) => t !== "strong");
    for (const tag of wrap) {
      const w = doc.createElement(tag);
      w.append(...Array.from(el.childNodes));
      el.append(w);
    }
  });

  body.querySelectorAll("*").forEach((el) => {
    for (const a of Array.from(el.attributes)) {
      const keep =
        (el.tagName === "A" && a.name === "href") ||
        (el.tagName === "IMG" && (a.name === "src" || a.name === "alt")) ||
        ((el.tagName === "TD" || el.tagName === "TH") && (a.name === "colspan" || a.name === "rowspan")) ||
        (el.tagName === "OL" && a.name === "start") ||
        a.name === "style"; // only text-align is left in style by the loop above
      if (!keep) el.removeAttribute(a.name);
    }
    // Spans and fonts carry only looks: keep their text.
    if (el.tagName === "SPAN" || el.tagName === "FONT") el.replaceWith(...Array.from(el.childNodes));
  });
  // Pictures pasted as data or local files cannot be saved: upload them with the picture button instead.
  body.querySelectorAll("img").forEach((img) => {
    if (!/^(https?:)?\/\//i.test(img.getAttribute("src") ?? "") && !(img.getAttribute("src") ?? "").startsWith("/")) img.remove();
  });
  return body.innerHTML;
}
