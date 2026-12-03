
"use client";

import React, { useEffect, useRef, useState } from "react";

/* =========================================================
   REVEAL ANIMATION
   Animates elements smoothly when they enter the viewport.
========================================================= */

export interface RevealProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
  once?: boolean;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 700,
  className = "",
  threshold = 0.15,
  once = true,
}: RevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Respect users who prefer reduced motion.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, once]);

  const getHiddenTransform = () => {
    switch (direction) {
      case "up":
        return "translate3d(0, 24px, 0)";
      case "down":
        return "translate3d(0, -24px, 0)";
      case "left":
        return "translate3d(24px, 0, 0)";
      case "right":
        return "translate3d(-24px, 0, 0)";
      case "none":
      default:
        return "translate3d(0, 0, 0)";
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translate3d(0, 0, 0)"
          : getHiddenTransform(),
        transitionProperty: "opacity, transform",
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        willChange: isVisible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

/* =========================================================
   ANIMATED COUNTER
   Counts up smoothly when the element enters the viewport.
========================================================= */

export interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 2200,
  className = "",
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setCount(target);
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [hasStarted, target]);

  useEffect(() => {
    if (!hasStarted) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || duration <= 0) {
      setCount(target);
      return;
    }

    let startTimestamp: number | null = null;
    let animationFrameId = 0;

    const step = (timestamp: number) => {
      if (startTimestamp === null) {
        startTimestamp = timestamp;
      }

      const progress = Math.min(
        (timestamp - startTimestamp) / duration,
        1
      );

      // Ease-out cubic animation.
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(easedProgress * target);

      setCount(currentValue);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [hasStarted, target, duration]);

  return (
    <span ref={elementRef} className={className}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/* =========================================================
   FLOATING WHATSAPP BUTTON
   Professional WhatsApp contact button for all pages.
========================================================= */

export interface FloatingWhatsAppProps {
  phoneNumber?: string;
  whatsappUrl?: string;
  className?: string;
}

export function FloatingWhatsApp({
  phoneNumber = "+251 91 222 1993",
  whatsappUrl = "https://wa.me/251912221993",
  className = "",
}: FloatingWhatsAppProps) {
  const message =
    "Hello TIKUR WUHA Well Drilling team, I would like to inquire about a water well drilling project.";

  const separator = whatsappUrl.includes("?") ? "&" : "?";

  const chatUrl = `${whatsappUrl}${separator}text=${encodeURIComponent(
    message
  )}`;

  return (
    <div
      className={`group fixed bottom-6 right-5 z-50 flex items-center gap-3 sm:bottom-8 sm:right-5 ${className}`}
    >
      {/* WhatsApp Label */}
      <div className="hidden sm:flex items-center rounded-xl border border-white/10 bg-[#071526] px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
        <span className="mr-2 h-2 w-2 rounded-full bg-[#22D3C5]" />
        <span>WhatsApp</span>
      </div>

      {/* WhatsApp Button */}
      <a
        href={chatUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contact TIKUR WUHA on WhatsApp at ${phoneNumber}`}
        className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-[#128C7E] text-white shadow-lg shadow-[#071526]/30 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0F766E] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#22D3C5]/40 active:scale-95"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.01 3C8.84 3 3.01 8.82 3.01 15.98c0 2.29.6 4.53 1.74 6.5L3 29l6.69-1.72a12.96 12.96 0 0 0 6.32 1.64h.01c7.17 0 13-5.82 13-12.98A12.9 12.9 0 0 0 25.21 6.8 12.9 12.9 0 0 0 16.01 3Zm0 23.72h-.01c-1.91 0-3.79-.52-5.42-1.51l-.39-.23-3.97 1.02 1.06-3.87-.25-.4a10.73 10.73 0 0 1-1.65-5.75c0-5.89 4.8-10.68 10.7-10.68 2.85 0 5.53 1.11 7.55 3.13a10.62 10.62 0 0 1 3.13 7.55c0 5.89-4.8 10.68-10.75 10.68Zm5.87-8c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.84-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55l-.62-.01c-.21 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7s1.17 3.13 1.33 3.35c.16.21 2.3 3.51 5.58 4.92.78.34 1.39.55 1.86.7.78.25 1.49.22 2.05.13.63-.09 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.13-.29-.21-.62-.37Z" />
        </svg>

        <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#22D3C5]" />
      </a>
    </div>
  );
}

/* =========================================================
   SHARED CARD HOVER EFFECT
========================================================= */

export const cardHoverElevation =
  "transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.01] hover:shadow-xl";
