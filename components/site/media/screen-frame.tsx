import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import type { ProductScreen, Resolved } from "@/content/types";
import { cn } from "@/lib/cn";

/** A plain browser window built from tokens: one bar with the address in mono, then the screen. */
export function BrowserFrame({ screen, sizes, className }: { screen: Resolved<ProductScreen>; sizes: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-default bg-surface", className)}>
      <div className="flex h-32 items-center justify-center border-b border-default bg-subtle px-12">
        {screen.address ? (
          <span className="flex items-center gap-4 font-mono text-site-stamp text-muted">
            <Icon name="lock" size={16} />
            {screen.address}
          </span>
        ) : null}
      </div>
      <Image
        src={screen.image.src}
        alt={screen.image.alt}
        width={screen.image.width}
        height={screen.image.height}
        sizes={sizes}
        className="block h-auto w-full"
      />
    </div>
  );
}

/** A plain phone built from tokens: a rounded body with a thin edge around the screen. */
export function PhoneFrame({ screen, sizes, className }: { screen: Resolved<ProductScreen>; sizes: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-strong bg-surface p-4", className)}>
      <Image
        src={screen.image.src}
        alt={screen.image.alt}
        width={screen.image.width}
        height={screen.image.height}
        sizes={sizes}
        className="block h-full w-full rounded-lg object-cover object-top"
      />
    </div>
  );
}
