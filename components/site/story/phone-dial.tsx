import type * as React from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

/* A phone's dial pad: its own glyphs, not content. */
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

type PhoneDialProps = {
  code: string;
  /** card (default): 240 wide, offset into a bento cell. hero: about 320 × 640, beside a hero's words. */
  size?: "card" | "hero";
  /**
   * The code types in once, a character every 120ms, each key lighting as it is pressed (in CSS, so it
   * needs no script). Reduced motion shows it typed.
   */
  typing?: boolean;
};

/**
 * A phone dialling a short code (Framer UI04, offset into its card and cut by the card's foot; or, in a
 * hero, Framer S02's product window cut by the stage's foot): the dial screen with the code, the pad and
 * the call button, nothing else. Built in the DOM, not a screenshot, so it stays sharp. Decorative: the
 * words beside it say the code.
 */
export function PhoneDial({ code, size = "card", typing = false }: PhoneDialProps) {
  const chars = Array.from(code);
  // The moment each key is pressed: the index of its character in the code.
  const pressed = (key: string) => chars.indexOf(key);
  return (
    <div className={cn("site-dial", size === "hero" && "site-dial-hero", typing && "site-dial-typing")} aria-hidden="true">
      <div className="site-dial-screen">
        {typing ? (
          <p className="site-dial-number">
            {chars.map((char, i) => (
              <span key={i} className="site-dial-char" style={{ "--i": i } as React.CSSProperties}>
                {char}
              </span>
            ))}
          </p>
        ) : (
          <p className="site-dial-number">{code}</p>
        )}
        <div className="site-dial-keys">
          {KEYS.map((key) => {
            const at = typing ? pressed(key) : -1;
            return at >= 0 ? (
              <span key={key} className="site-dial-key" data-pressed="" style={{ "--i": at } as React.CSSProperties}>
                {key}
              </span>
            ) : (
              <span key={key} className="site-dial-key">
                {key}
              </span>
            );
          })}
        </div>
        <span className="site-dial-call">
          <Icon name="call" variant="bold" size={24} />
        </span>
      </div>
    </div>
  );
}
