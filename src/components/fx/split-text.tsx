"use client";

import type { ElementType } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT_EXPO, VIEWPORT } from "./motion-config";
import { cn } from "@/lib/utils";

type Token = { text: string; highlight: boolean };

/** A token that is nothing but punctuation must not be spaced off on its own. */
const PUNCTUATION_ONLY = /^[.,;:!?)\]…"'’”]+$/;

/**
 * Splits on `*asterisk pairs*` first so a highlight can span several words,
 * then breaks the rest into individual words.
 *
 * Punctuation that trails a highlight (`*runs on*.`) is re-joined to the word
 * before it — otherwise the mask would render "runs on ." with a visible gap.
 */
function tokenize(input: string): Token[] {
  const words = input
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .flatMap((segment) => {
      const highlight = segment.startsWith("*") && segment.endsWith("*");
      const body = highlight ? segment.slice(1, -1) : segment;
      return body
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ text: word, highlight }));
    });

  return words.reduce<Token[]>((tokens, word) => {
    const previous = tokens.at(-1);
    if (previous && PUNCTUATION_ONLY.test(word.text)) {
      previous.text += word.text;
      return tokens;
    }
    tokens.push({ ...word });
    return tokens;
  }, []);
}

type SplitTextProps = {
  /** Wrap any part in asterisks to render it in the accent colour: `we *build* things`. */
  text: string;
  as?: ElementType;
  className?: string;
  /** Seconds before the first word moves. */
  delay?: number;
  /** Seconds between words. */
  stagger?: number;
  duration?: number;
  /** Animate on mount instead of on scroll — for above-the-fold headings. */
  immediate?: boolean;
};

/**
 * Headline reveal: every word rises out from under its own clipping mask.
 *
 * Masking per word (rather than per line) means it survives any wrap point,
 * at any viewport width, without measuring the text first.
 */
export function SplitText({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  stagger = 0.042,
  duration = 0.95,
  immediate = false,
}: SplitTextProps) {
  const reduceMotion = useReducedMotion();
  const tokens = tokenize(text);

  if (reduceMotion) {
    return (
      <Tag className={className}>
        {tokens.map((token, i) => (
          <span key={i} className={token.highlight ? "text-cyan" : undefined}>
            {token.text}
            {i < tokens.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
    );
  }

  const motionProps = immediate
    ? { initial: { y: "116%" }, animate: { y: 0 } }
    : { initial: { y: "116%" }, whileInView: { y: 0 }, viewport: VIEWPORT };

  return (
    <Tag className={className}>
      {tokens.map((token, i) => (
        <span key={i}>
          {/* Negative margin gives descenders room without changing line height. */}
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              className={cn("inline-block", token.highlight && "text-cyan")}
              {...motionProps}
              transition={{ duration, delay: delay + i * stagger, ease: EASE_OUT_EXPO }}
            >
              {token.text}
            </motion.span>
          </span>
          {i < tokens.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
