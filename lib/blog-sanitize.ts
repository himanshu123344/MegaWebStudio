import sanitizeHtml from "sanitize-html";

/** Only text-align survives in a style attribute (the editor's alignment buttons). */
const ALIGN = [/^(left|center|right|justify)$/];

/**
 * Cleans a post body from the editor before it is saved. Runs on the server, so a crafted request
 * cannot store scripts, event handlers, iframes, inline styles or javascript: links.
 */
export function sanitizeBlogHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ["p", "br", "h2", "h3", "h4", "strong", "em", "u", "s", "a", "ul", "ol", "li", "blockquote", "table", "thead", "tbody", "tr", "th", "td", "img", "hr", "code"],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "width", "height"],
      ol: ["start"],
      th: ["colspan", "rowspan", "style"],
      td: ["colspan", "rowspan", "style"],
      p: ["style"],
      h2: ["style"],
      h3: ["style"],
      h4: ["style"],
    },
    allowedStyles: { "*": { "text-align": ALIGN } },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      h1: "h2", // the page title is the only H1
      h5: "h4",
      h6: "h4",
      b: "strong",
      i: "em",
      strike: "s",
      del: "s",
      a: (tagName, attribs) => {
        const external = /^https?:\/\//i.test(attribs.href ?? "");
        return {
          tagName,
          attribs: { href: attribs.href ?? "", ...(external && attribs.target === "_blank" ? { target: "_blank", rel: "noopener noreferrer" } : {}) },
        };
      },
    },
    // A picture needs a full https link or a path on this site ("/uploads/…"); anything else is dropped.
    exclusiveFilter: (frame) => frame.tag === "img" && !/^(https?:\/\/|\/(?!\/))/i.test(frame.attribs.src || ""),
  })
    .replace(/<p>(\s|&nbsp;|<br \/>)*<\/p>/g, "") // empty paragraphs left by pasting
    .trim();
}
