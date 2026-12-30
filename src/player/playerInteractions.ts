import type { ComponentProps } from "react";
import { v13Audio, type V13SeId } from "../audio/v13Audio";

export function buttonSound(
  action: () => void,
  sound: V13SeId = "confirm",
  enabled = true,
): Pick<ComponentProps<"button">, "onPointerDown" | "onClick"> {
  return {
    onPointerDown(event) {
      if (enabled && event.isPrimary && event.button === 0) {
        v13Audio.playSe(sound);
      }
    },
    onClick(event) {
      if (!enabled) return;
      if (event.detail === 0) v13Audio.playSe(sound);
      action();
    },
  };
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
