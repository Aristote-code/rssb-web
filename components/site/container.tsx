import * as React from "react";
import { cn } from "@/lib/cn";

type ContainerProps = React.HTMLAttributes<HTMLDivElement>;

/** The page container: 1200 of content, centred, with 24 gutters (16 below 640). */
export function Container({ className, ...props }: ContainerProps) {
  return <div className={cn("site-container mx-auto w-full px-16 sm:px-24", className)} {...props} />;
}
