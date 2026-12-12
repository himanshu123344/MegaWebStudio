/** Limits shared by the chat window and the /api/chat route. Safe to import in the browser. */
export type ChatMessage = { role: "user" | "assistant"; content: string };

export const CHAT_MAX_INPUT = 600; // characters per visitor message
export const CHAT_MAX_TURNS = 20; // latest messages sent with each request
