"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import toast from "react-hot-toast";
import {
  Bot,
  ChevronRight,
  Loader2,
  MapPin,
  MessageCircle,
  RotateCcw,
  SendHorizontal,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  ASSISTANT_DISCLAIMER,
  ASSISTANT_ERROR_REPLY,
  ASSISTANT_MAX_INPUT,
  ASSISTANT_NAME,
  ASSISTANT_SUGGESTIONS,
  ASSISTANT_TAGLINE,
  ASSISTANT_WELCOME,
  type AssistantApiMessage,
  type AssistantItemCard,
  type AssistantMessage,
} from "@/config/assistant";
import { ApiError } from "@/lib/api/client";
import { sendAssistantMessage } from "@/lib/actions/assistant";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

const PANEL_ID = "pizzahub-assistant-panel";
const WELCOME_MESSAGE_ID = "assistant-welcome";

let messageCounter = 0;
const nextMessageId = () => `assistant-msg-${Date.now()}-${messageCounter++}`;

const createWelcomeMessage = (): AssistantMessage => ({
  id: WELCOME_MESSAGE_ID,
  role: "assistant",
  content: ASSISTANT_WELCOME,
});

const URL_SPLIT_PATTERN = /(https?:\/\/[^\s<]+)/g;
const URL_TRAILING_PUNCTUATION = /[.,;:!?)\]]+$/;

/** Turns plain-text URLs in assistant replies into safe clickable links. */
const MessageContent = ({
  content,
  isUser,
}: {
  content: string;
  isUser: boolean;
}) => {
  if (isUser) return <>{content}</>;

  const parts = content.split(URL_SPLIT_PATTERN);

  return (
    <>
      {parts.map((part, index) => {
        // Odd indexes are capture groups from the URL regex
        if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;

        const trailing = part.match(URL_TRAILING_PUNCTUATION)?.[0] ?? "";
        const url = trailing ? part.slice(0, -trailing.length) : part;

        if (!url) return <Fragment key={index}>{part}</Fragment>;

        return (
          <Fragment key={index}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-medium underline break-all underline-offset-2 hover:opacity-80"
            >
              {url}
            </a>
            {trailing}
          </Fragment>
        );
      })}
    </>
  );
};

/** Compact menu item card linking to the item's details page. */
const ItemCard = ({
  item,
  onNavigate,
}: {
  item: AssistantItemCard;
  onNavigate?: () => void;
}) => (
  <Link
    href={`/browse-menu/${item.id}`}
    onClick={onNavigate}
    className="border-border bg-background hover:bg-accent focus-visible:border-ring focus-visible:ring-ring/50 group flex w-full items-center gap-3 rounded-xl border p-2 transition-colors outline-none focus-visible:ring-3"
  >
    <span className="bg-muted flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg">
      {item.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
        />
      ) : (
        <UtensilsCrossed
          className="text-muted-foreground size-5"
          aria-hidden="true"
        />
      )}
    </span>

    <span className="min-w-0 flex-1">
      <span className="font-heading text-foreground block truncate text-sm font-semibold">
        {item.itemName}
      </span>
      <span className="text-muted-foreground mt-0.5 flex items-center gap-1 text-xs">
        <MapPin className="size-3 shrink-0" aria-hidden="true" />
        <span className="truncate">
          {item.location || item.category || "PizzaHub"}
        </span>
      </span>
      <span className="mt-1 flex items-center justify-between gap-2">
        <span className="text-primary text-sm font-semibold">
          ${item.price}
        </span>
        {item.vendorName && (
          <span className="text-muted-foreground truncate text-[11px]">
            {item.vendorName}
          </span>
        )}
      </span>
    </span>

    <ChevronRight
      className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
      aria-hidden="true"
    />
  </Link>
);

/** Small typing indicator shown while a reply is "on its way". */
const TypingIndicator = () => {
  const { t } = useLanguage();

  return (
    <div className="flex justify-start">
      <div
        className="bg-muted border-border flex items-center gap-1 rounded-2xl rounded-bl-sm border px-3.5 py-3"
        role="status"
        aria-label={t("Assistant is typing")}
      >
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            className="bg-muted-foreground/60 size-1.5 animate-bounce rounded-full motion-reduce:animate-none"
            style={{ animationDelay: `${delay}ms` }}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
};

/**
 * Floating PizzaHub AI assistant.
 * Fixed circular trigger in the bottom-right corner; clicking toggles an
 * expandable chat panel above it. Messages are answered by the backend
 * (POST /api/chats → Gemini), scoped to questions about PizzaHub only.
 */
const AIAssistantWidget = () => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>(() => [
    createWelcomeMessage(),
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  // Incremented on reset so a late reply from an old request is ignored
  const requestIdRef = useRef(0);

  // Move focus into the composer once the panel has opened
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  // Escape closes the widget and returns focus to the trigger
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent | globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Keep the newest message in view
  useEffect(() => {
    if (!isOpen) return;
    const el = messagesRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [isOpen, messages, isSending, reduce]);

  const closeAssistant = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const toggleAssistant = () => {
    if (isOpen) closeAssistant();
    else setIsOpen(true);
  };

  const resetChat = () => {
    requestIdRef.current += 1;
    setIsSending(false);
    setError(null);
    setMessages([createWelcomeMessage()]);
    setInput("");
    inputRef.current?.focus();
  };

  const sendMessage = async (rawText?: string) => {
    const content = (rawText ?? input).trim();
    if (!content || isSending) return;

    const userMessage: AssistantMessage = {
      id: nextMessageId(),
      role: "user",
      content,
    };

    // Greeting is UI-only, so don't send it to the AI as conversation history
    const history: AssistantApiMessage[] = [...messages, userMessage]
      .filter((message) => message.id !== WELCOME_MESSAGE_ID)
      .map(({ role, content: text }) => ({ role, content: text }));

    const requestId = ++requestIdRef.current;

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setError(null);
    setIsSending(true);

    try {
      const { reply, items } = await sendAssistantMessage(history);
      if (requestIdRef.current !== requestId) return;

      setMessages((prev) => [
        ...prev,
        {
          id: nextMessageId(),
          role: "assistant",
          content: reply,
          items: items?.length ? items : undefined,
        },
      ]);
    } catch (err) {
      if (requestIdRef.current !== requestId) return;

      const message =
        err instanceof ApiError && err.message
          ? err.message
          : ASSISTANT_ERROR_REPLY;

      setError(message);
      toast.error(t(message));
    } finally {
      if (requestIdRef.current === requestId) {
        setIsSending(false);
        inputRef.current?.focus();
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage();
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      sendMessage();
    }
  };

  const showSuggestions = messages.length === 1 && !isSending;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="assistant-panel"
            id={PANEL_ID}
            role="dialog"
            aria-modal="false"
            aria-label={t("PizzaHub AI assistant")}
            initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-border bg-card text-card-foreground absolute right-0 bottom-[calc(100%+0.75rem)] flex h-[min(24rem,calc(100dvh-8rem))] w-[min(23rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border shadow-2xl"
          >
            {/* Header */}
            <header className="border-border flex items-center gap-3 border-b px-4 py-3">
              <span
                className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-full"
                aria-hidden="true"
              >
                <Bot className="size-5" />
              </span>
              <div className="min-w-0 flex-1 leading-tight">
                <h2 className="font-heading truncate text-sm font-semibold">
                  {t(ASSISTANT_NAME)}
                </h2>
                <p className="text-muted-foreground mt-1 flex items-center gap-1.5 text-xs">
                  <span
                    className="bg-success inline-flex size-1.5 shrink-0 rounded-full"
                    aria-hidden="true"
                  />
                  <span className="truncate">{t(ASSISTANT_TAGLINE)}</span>
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={resetChat}
                disabled={isSending}
                aria-label={t("Reset chat")}
                title={t("Reset chat")}
                className="text-muted-foreground cursor-pointer rounded-lg"
              >
                <RotateCcw aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={closeAssistant}
                aria-label={t("Close assistant")}
                title={t("Close assistant")}
                className="text-muted-foreground cursor-pointer rounded-lg"
              >
                <X aria-hidden="true" />
              </Button>
            </header>

            {/* Messages */}
            <div
              ref={messagesRef}
              role="log"
              aria-live="polite"
              aria-relevant="additions text"
              aria-label={t("Chat messages")}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((message) => {
                const isUser = message.role === "user";
                const hasItems = !isUser && Boolean(message.items?.length);

                return (
                  <div
                    key={message.id}
                    className={cn(
                      "flex",
                      isUser ? "justify-end" : "justify-start",
                    )}
                  >
                    <div
                      className={cn(
                        "flex min-w-0 flex-col gap-2",
                        isUser
                          ? "max-w-[85%] items-end"
                          : hasItems
                            ? "w-full max-w-[92%] items-stretch"
                            : "max-w-[85%] items-start",
                      )}
                    >
                      <div
                        className={cn(
                          "px-3.5 py-2.5 text-sm leading-relaxed break-words whitespace-pre-wrap",
                          isUser
                            ? "bg-primary text-primary-foreground rounded-2xl rounded-br-sm"
                            : "bg-muted text-foreground border-border w-fit max-w-full rounded-2xl rounded-bl-sm border",
                        )}
                      >
                        <MessageContent
                          content={
                            message.id === WELCOME_MESSAGE_ID
                              ? t(message.content)
                              : message.content
                          }
                          isUser={isUser}
                        />
                      </div>

                      {hasItems && (
                        <div className="grid gap-2">
                          {message.items?.map((item) => (
                            <ItemCard
                              key={item.id}
                              item={item}
                              onNavigate={closeAssistant}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isSending && <TypingIndicator />}

              {error && !isSending && (
                <div
                  role="alert"
                  className="border-destructive/40 bg-destructive/10 text-destructive rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed"
                >
                  {t(error)}
                </div>
              )}

              {/* Quick prompts (only before the first user message) */}
              {showSuggestions && (
                <div className="space-y-2 pt-1">
                  <p className="text-muted-foreground text-xs">
                    {t("Try asking")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ASSISTANT_SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => sendMessage(suggestion)}
                        className="border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:ring-ring/50 cursor-pointer rounded-full border px-3 py-1.5 text-left text-xs transition-colors outline-none focus-visible:ring-3"
                      >
                        {t(suggestion)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="border-border bg-card border-t p-3"
            >
              <div className="border-input bg-background focus-within:border-ring focus-within:ring-ring/50 flex items-end gap-1.5 rounded-xl border p-1.5 transition-colors focus-within:ring-3">
                <Textarea
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  rows={1}
                  maxLength={ASSISTANT_MAX_INPUT}
                  placeholder={t("Ask about pizzas, orders, delivery…")}
                  aria-label={t("Message the assistant")}
                  disabled={isSending}
                  className="max-h-28 min-h-9 resize-none border-0 bg-transparent px-2 py-1.5 text-sm shadow-none focus-visible:border-0 focus-visible:ring-0 dark:bg-transparent"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!input.trim() || isSending}
                  aria-label={t("Send message")}
                  title={t("Send message")}
                  className="size-9 shrink-0 cursor-pointer rounded-lg bg-(image:--gradient-primary) text-white hover:opacity-90"
                >
                  {isSending ? (
                    <Loader2 className="animate-spin" aria-hidden="true" />
                  ) : (
                    <SendHorizontal aria-hidden="true" />
                  )}
                </Button>
              </div>
              <p className="text-muted-foreground mt-2 px-1 text-[11px] leading-relaxed">
                {t(ASSISTANT_DISCLAIMER)}
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating trigger */}
      <button
        ref={triggerRef}
        type="button"
        onClick={toggleAssistant}
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        aria-label={
          isOpen
            ? t("Close PizzaHub AI assistant")
            : t("Open PizzaHub AI assistant")
        }
        className={cn(
          buttonVariants({ variant: "default" }),
          "bg-(image:--gradient-primary) relative size-12 cursor-pointer rounded-full text-white shadow-lg shadow-primary/25 transition-all hover:opacity-90 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        )}
      >
        {isOpen ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="size-5" aria-hidden="true" />
        )}
        {!isOpen && (
          <span
            className="bg-success ring-card absolute top-0 right-0 size-2.5 rounded-full ring-2"
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  );
};

export default AIAssistantWidget;
