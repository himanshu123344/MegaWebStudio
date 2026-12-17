import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import { getSiteSettings } from "@/lib/site";
import { chatProvider } from "@/lib/chat-provider";
import { getPrivacyContent } from "@/lib/cms/docs/pages";
import LegalPage from "../LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "Privacy Policy | Meta Web Studio",
    description:
      "Read how Meta Web Studio collects, uses and protects your personal information when you use our website and services.",
    path: "/privacy-policy",
  });
}

export default async function PrivacyPolicyPage() {
  const [content, { siteName, contactEmail }] = await Promise.all([getPrivacyContent(), getSiteSettings()]);
  const chat = chatProvider();

  // Written from the live setup, so it always names the AI provider in use. Hidden when the chat is off.
  const chatSection = chat
    ? {
        heading: "Chat assistant",
        anchor: "chat",
        paragraphs: [
          `The chat on this site is answered by an AI model, not a person. What you type is sent to ${
            chat === "gemini" ? "Google, which runs the Gemini model," : "Anthropic, which runs the Claude model,"
          } to write the reply.${chat === "gemini" ? " Google may use this text to improve its products." : ""} Please do not share passwords, payment details or other sensitive information in it.`,
          "Chats are not saved on this website. If you send the quote form from the chat window, the chat is included with your enquiry so the request is clear.",
        ],
      }
    : undefined;

  return (
    <LegalPage
      content={content}
      values={{ siteName, email: contactEmail }}
      extra={chatSection && { after: "push", section: chatSection }}
    />
  );
}
