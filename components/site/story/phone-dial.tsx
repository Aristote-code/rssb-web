import { Icon } from "@/components/ui/icon";

/* A phone's dial pad: its own glyphs, not content. */
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

/**
 * A phone dialling a short code (Framer UI04, offset into its card and cut by the card's foot): the
 * dial screen with the code typed, the pad and the call button, nothing else. Built in the DOM, not a
 * screenshot, so it stays sharp. Decorative: the card says the code in words.
 */
export function PhoneDial({ code }: { code: string }) {
  return (
    <div className="site-dial" aria-hidden="true">
      <div className="site-dial-screen">
        <p className="site-dial-number">{code}</p>
        <div className="site-dial-keys">
          {KEYS.map((key) => (
            <span key={key} className="site-dial-key">
              {key}
            </span>
          ))}
        </div>
        <span className="site-dial-call">
          <Icon name="call" variant="bold" size={24} />
        </span>
      </div>
    </div>
  );
}
