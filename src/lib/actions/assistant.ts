import { apiFetch } from "@/lib/api/client";
import type { AssistantApiMessage, AssistantItemCard } from "@/config/assistant";

// Public chat endpoint — guests can use the assistant too, so no auth token
export const sendAssistantMessage = async (messages: AssistantApiMessage[]) => {
  if (!messages.length) throw new Error("Message is required.");

  return apiFetch<{ reply: string; items?: AssistantItemCard[] }>(
    "/api/chats",
    {
      method: "POST",
      auth: false,
      body: JSON.stringify({ messages }),
    },
  );
};
