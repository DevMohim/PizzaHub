export type AssistantRole = "user" | "assistant";

/** Menu item card attached to an assistant reply */
export interface AssistantItemCard {
  id: string;
  itemName: string;
  category: string;
  price: number;
  location: string;
  vendorName: string;
  image: string;
}

export interface AssistantMessage {
  id: string;
  role: AssistantRole;
  content: string;
  /** Clickable menu item cards shown under an assistant reply */
  items?: AssistantItemCard[];
}

/** Message shape sent to POST /api/chats */
export interface AssistantApiMessage {
  role: AssistantRole;
  content: string;
}

export const ASSISTANT_NAME = "PizzaHub Assistant";
export const ASSISTANT_TAGLINE = "Menus, orders & delivery help";

export const ASSISTANT_WELCOME =
  "Hi! I'm the PizzaHub assistant. Ask me about our menu, your orders, delivery or vendor plans.";

export const ASSISTANT_SUGGESTIONS = [
  "Recommend a pizza for tonight",
  "How do I track my order?",
  "Can I cancel an order?",
  "How does the vendor premium plan work?",
] as const;

export const ASSISTANT_DISCLAIMER =
  "AI can make mistakes — verify order details in your dashboard.";

export const ASSISTANT_MAX_INPUT = 600;

export const ASSISTANT_ERROR_REPLY =
  "Sorry, I couldn't reach the assistant. Please try again in a moment.";
