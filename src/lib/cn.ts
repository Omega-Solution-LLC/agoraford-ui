import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * The library's custom text sizes (title, body, ...) would otherwise be read as
 * colors and dropped next to `text-foreground`. Teach the merger about them.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      // Without this, rounded-card cannot override rounded-control and CSS order decides.
      rounded: [{ rounded: ["control", "card", "panel", "page", "pill"] }],
      "font-size": [{ text: ["title", "section", "subtitle", "body", "control", "small", "caption"] }],
      // Custom height/width tokens are not in tailwind-merge's default scales, so
      // h-auto / w-auto must be registered to override h-control-md / w-control-md.
      h: [{ h: ["topbar", "control-sm", "control-md", "control-lg"] }],
      w: [{ w: ["sidebar", "control-sm", "control-md", "control-lg"] }],
    },
  },
});

/** Merge class names, resolving Tailwind conflicts. Use for every component. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
