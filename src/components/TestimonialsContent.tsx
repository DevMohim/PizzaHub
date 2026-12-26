// src/components/home/TestimonialsContent.tsx
"use client";

import { BadgeCheck, MessageSquareQuote, Star } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { TranslateVars } from "@/lib/i18n/types";

export type Testimonial = {
  /** Stable key — reviews use their MongoDB id. */
  id?: string;
  quote: string;
  name: string;
  meta: string;
  /** Optional translatable template for `meta` (with `{name}` placeholders). */
  metaKey?: string;
  metaVars?: TranslateVars;
  initials: string;
  avatarUrl?: string | null;
  /** 1–5 star rating. Defaults to 5 for curated fallback testimonials. */
  rating?: number;
  avatarClassName: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** Star rating row — filled stars match the review's rating (default 5★). */
const Rating = ({ rating = 5 }: { rating?: number }) => {
  const { t } = useLanguage();
  const rounded = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={t("Rated {n} out of 5 stars", { n: rounded })}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={
            index < rounded
              ? "fill-primary text-primary size-4"
              : "text-muted-foreground/30 size-4"
          }
          aria-hidden="true"
        />
      ))}
    </div>
  );
};

const TestimonialsContent = ({
  testimonials,
}: {
  testimonials: Testimonial[];
}) => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const viewport = { once: true, amount: 0.2 } as const;

  // Aggregate chip: real average when testimonials are reviews, else 5.0
  const hasRealRatings = testimonials.some(
    (testimonial) => typeof testimonial.rating === "number",
  );
  const ratings = testimonials.map((testimonial) => testimonial.rating ?? 5);
  const averageRating = ratings.length
    ? ratings.reduce((sum, value) => sum + value, 0) / ratings.length
    : 5;
  const ratingCaption = hasRealRatings
    ? testimonials.length === 1
      ? t("from {count} verified customer review", { count: 1 })
      : t("from {count} verified customer reviews", {
          count: testimonials.length,
        })
    : t("from our first customers");
  const motionProps = {
    initial: reduce ? false : ("hidden" as const),
    whileInView: reduce ? undefined : ("visible" as const),
    viewport,
  };

  return (
    <section
      aria-labelledby="testimonials-section-heading"
      className="bg-background w-full py-14 sm:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          variants={fadeUp}
          {...motionProps}
        >
          <div className="max-w-2xl">
            <p className="text-primary flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase">
              <MessageSquareQuote
                className="size-3.5 shrink-0"
                aria-hidden="true"
              />
              {t("Customer testimonials")}
            </p>

            <h2
              id="testimonials-section-heading"
              className="font-heading mt-3 text-4xl font-bold tracking-tight sm:text-5xl"
            >
              {t("What our")}{" "}
              <span className="text-primary italic">{t("customers say")}</span>
            </h2>

            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              {t(
                "Real words from people who ordered their last pizza through PizzaHub — no scripts, just dinner.",
              )}
            </p>
          </div>

          {/* Aggregate rating chip */}
          <div className="border-border bg-card flex w-fit shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 shadow-xs">
            <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
              <Star className="size-5 fill-primary" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="font-heading text-xl font-bold">
                {averageRating.toFixed(1)}
              </p>
              <p className="text-muted-foreground text-xs">{ratingCaption}</p>
            </div>
          </div>
        </motion.div>

        {/* Testimonial grid */}
        <motion.div
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
          variants={gridVariants}
          {...motionProps}
        >
          {testimonials.map((testimonial, index) => (
            <motion.figure
              key={testimonial.id ?? `${testimonial.name}-${index}`}
              variants={cardVariants}
              whileHover={reduce ? undefined : { y: -4 }}
              className="group border-border bg-card hover:border-primary/30 relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-[border-color,box-shadow] duration-200 hover:shadow-lg sm:p-6"
            >
              {/* Decorative oversized quote mark */}
              <span
                aria-hidden="true"
                className="text-primary/10 font-heading pointer-events-none absolute -top-4 right-4 text-7xl leading-none font-bold select-none"
              >
                &ldquo;
              </span>

              <Rating rating={testimonial.rating} />

              <blockquote className="text-foreground/90 relative mt-4 flex-1 text-sm leading-relaxed">
                {testimonial.quote}
              </blockquote>

              <figcaption className="border-border mt-5 flex items-center gap-3 border-t pt-4">
                {testimonial.avatarUrl ? (
                  <span className="size-10 shrink-0 overflow-hidden rounded-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={testimonial.avatarUrl}
                      alt={testimonial.name}
                      className="size-full object-cover"
                      loading="lazy"
                    />
                  </span>
                ) : (
                  <span
                    className={`font-heading flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${testimonial.avatarClassName}`}
                    aria-hidden="true"
                  >
                    {testimonial.initials}
                  </span>
                )}

                <div className="min-w-0 leading-tight">
                  <p className="font-heading truncate text-sm font-semibold">
                    {t(testimonial.name)}
                  </p>
                  <p className="text-muted-foreground truncate text-xs">
                    {testimonial.metaKey
                      ? t(testimonial.metaKey, testimonial.metaVars)
                      : t(testimonial.meta)}
                  </p>
                </div>

                <BadgeCheck
                  className="text-primary ml-auto size-4 shrink-0"
                  aria-hidden="true"
                />
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsContent;
