import { area, group, list, strings, text } from "../fields";
import { getContent } from "../store";
import type { Field } from "../types";

/** Text that appears on every page: top bar, menu, footer, the Enquiry Now popup and the chat window. */
export const SITE_DEFAULTS = {
  topBar: { hours: "Mon–Sat, 10 AM – 7 PM", whatsappLabel: "Chat on WhatsApp" },
  menu: {
    links: [
      { label: "Portfolio", link: "/portfolio" },
      { label: "Pricing", link: "/pricing" },
      { label: "Blog", link: "/blog" },
      { label: "About", link: "/about" },
      { label: "Contact", link: "/contact" },
    ],
  },
  footer: {
    aboutTitle: "About the Studio",
    linksTitle: "Quick Links",
    links: [
      { label: "Home", link: "/" },
      { label: "About Us", link: "/about" },
      { label: "Services", link: "/services" },
      { label: "Our Work", link: "/portfolio" },
      { label: "Design Concepts", link: "/design-concepts" },
      { label: "Pricing", link: "/pricing" },
      { label: "Blog", link: "/blog" },
      { label: "Contact Us", link: "/contact" },
    ],
    servicesTitle: "What We Offer",
    contactTitle: "Get in Touch",
  },
  popup: {
    label: "How we work",
    headline: "Websites, apps and marketing that bring you enquiries",
    text: "6+ years and 50+ client websites. Tell us what you need and we will suggest the right plan, with a clear price.",
    formTitle: "Start Your Project Discussion",
    formNote: "Free consultation. No obligation.",
    button: "Get a Free Consultation",
    promises: [
      { title: "Price agreed before work starts", text: "You get the scope, a fixed price and a timeline in writing. No surprise bills halfway through." },
      {
        title: "You talk to the people who build it",
        text: "Your project is never passed on to another agency. You speak with our team from the first call to launch.",
      },
      { title: "Mobile-first and ready for Google", text: "Every page is built for phones first, loads quickly and has clean headings and structured data." },
      { title: "Help after go-live", text: "Questions and small changes after launch are part of how we work, not an afterthought." },
    ],
  },
  chat: {
    welcomeTitle: "Hello, welcome to Meta Web Studio.",
    welcomeText: "I can answer questions about our websites, apps, design, SEO and pricing. How can I help you today?",
    starters: ["How much does a website cost?", "I need an online store", "How long does a website take?", "Do you build mobile apps?"],
  },
};

export type SiteContent = typeof SITE_DEFAULTS;

const links = (key: string, label: string, help?: string) =>
  list(key, label, "Link", "label", [text("label", "Text"), text("link", "Goes to", "A page on the site, e.g. /pricing.")], help);

export const SITE_FIELDS: Field[] = [
  group("topBar", "Top bar", [
    text("hours", "Working hours", "The dark strip above the menu. Phone and email come from Settings."),
    text("whatsappLabel", "WhatsApp link text"),
  ]),
  group("menu", "Main menu", [links("links", "Menu links", "Shown after the Services menu. The Services menu lists your services automatically.")]),
  group("footer", "Footer", [
    text("aboutTitle", "About heading", "The about text itself is in Settings → Footer text."),
    text("linksTitle", "Links heading"),
    links("links", "Footer links"),
    text("servicesTitle", "Services heading", "Your service categories are listed under it automatically."),
    text("contactTitle", "Contact heading"),
  ]),
  group("popup", "Enquiry Now popup", [
    text("label", "Small label (left side)", "Shown when there are no published reviews."),
    text("headline", "Headline (left side)"),
    area("text", "Text (left side)", undefined, 2),
    list("promises", "Slides (left side)", "Slide", "title", [text("title", "Heading"), area("text", "Text", undefined, 2)], "Shown when there are no published reviews."),
    text("formTitle", "Form heading"),
    text("formNote", "Line under the form heading"),
    text("button", "Send button text"),
  ], "The form that opens from the Enquiry Now tab. During a festival offer, the offer text from Settings is used instead."),
  group("chat", "Chat window", [
    text("welcomeTitle", "Welcome line"),
    area("welcomeText", "Welcome text", undefined, 2),
    strings("starters", "Suggested questions", "Question", "Buttons visitors can tap to ask a common question."),
  ]),
];

export const getSiteContent = () => getContent("site", SITE_DEFAULTS);
