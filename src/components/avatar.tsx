"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import { useState, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

export type AvatarState = "idle" | "blink" | "wave" | "happy";

export const AVATAR_SRC = "/images/hadi-avatar.png";

const STATE_CYCLE: AvatarState[] = ["idle", "wave", "happy", "blink"];

const STATE_ANIMATIONS: Record<
  AvatarState,
  { animate: Record<string, number[]>; transition: Transition }
> = {
  idle: {
    animate: { y: [0, -7, 0] },
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
  },
  blink: {
    animate: { scaleY: [1, 0.94, 1], y: [0, -2, 0] },
    transition: {
      duration: 2.8,
      times: [0, 0.06, 0.14],
      repeatDelay: 2.2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  wave: {
    animate: { rotate: [0, -5, 5, -5, 0] },
    transition: { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
  },
  happy: {
    animate: { scale: [1, 1.05, 1], y: [0, -5, 0] },
    transition: { duration: 1.1, repeat: Infinity, ease: "easeOut" },
  },
};

interface AvatarProps {
  /** Animation state. Ignored per-cycle when `interactive` is true. */
  state?: AvatarState;
  /** Cycles through states on click. */
  interactive?: boolean;
  /** Pixel size of the circular frame. */
  size?: number;
  className?: string;
  /** Eager-load (for above-the-fold usage). */
  preload?: boolean;
  /** Show the ambient gradient ring. */
  ring?: boolean;
}

/**
 * Reusable personal avatar. The artwork is a single replaceable PNG
 * (public/images/hadi-avatar.png); each "state" is expressed as motion applied
 * to the image so a future multi-frame/animated asset can slot in without
 * changing consumers.
 */
export function Avatar({
  state = "idle",
  interactive = false,
  size = 176,
  className,
  preload = false,
  ring = true,
}: AvatarProps) {
  const reduceMotion = useReducedMotion();
  const [liveState, setLiveState] = useState<AvatarState>(state);
  const activeState = interactive ? liveState : state;
  const animation = STATE_ANIMATIONS[activeState];
  const looping = !reduceMotion;

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (!interactive) return;
    event.preventDefault();
    setLiveState((current) => {
      const next = STATE_CYCLE[(STATE_CYCLE.indexOf(current) + 1) % STATE_CYCLE.length];
      return next;
    });
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      disabled={!interactive}
      aria-label={
        interactive
          ? "Luqman's avatar — click to change the animation"
          : "Luqman Hadi Sudiana"
      }
      style={{ width: size, height: size }}
      className={cn(
        "group relative block shrink-0 rounded-full",
        interactive ? "cursor-pointer" : "cursor-default",
        className,
      )}
    >
      {ring ? (
        <span
          aria-hidden
          className="absolute -inset-2 rounded-full bg-[conic-gradient(from_140deg,var(--accent)_0%,transparent_28%,transparent_68%,var(--accent-2)_88%,var(--accent)_100%)] opacity-60 blur-[2px] transition-opacity duration-300 group-hover:opacity-90"
        />
      ) : null}
      <motion.span
        aria-hidden
        className="absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
        animate={looping ? { opacity: [0.6, 1, 0.6] } : undefined}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="relative block size-full overflow-hidden rounded-full border border-line bg-elev"
        style={{ transformOrigin: "50% 88%" }}
        animate={looping ? animation.animate : undefined}
        transition={animation.transition}
      >
        <Image
          src={AVATAR_SRC}
          alt="Illustrated portrait of Luqman Hadi Sudiana"
          width={size * 2}
          height={size * 2}
          loading={preload ? "eager" : "lazy"}
          draggable={false}
          className="size-full select-none object-cover"
        />
      </motion.span>
      {interactive ? (
        <span className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 translate-y-full rounded-full border border-line bg-elev px-3 py-1 font-mono text-[11px] text-subtle opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          {activeState}
        </span>
      ) : null}
    </motion.button>
  );
}
