"use client";

import React from "react";
import clsx from "clsx";

/* === MotionBox ===
   Glassmorphism + floating neon aura */
export const MotionBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    className="relative glass backdrop-blur-md bg-white/5 border border-purple-500/30 
               shadow-[0_0_20px_rgba(255,0,255,0.4)] animate-float p-6 rounded-lg"
  >
    {children}
  </div>
);

/* === GlowCTA ===
   Neon flicker CTA button */
interface GlowCTAProps {
  onClick?: () => void;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export const GlowCTA: React.FC<GlowCTAProps> = ({
  onClick,
  children,
  style,
  className,
}) => (
  <button
    onClick={onClick}
    style={style}
    className={clsx(
      "px-6 py-3 rounded-md font-bold tracking-wide uppercase transition-all duration-300",
      "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500",
      "hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500",
      "text-white shadow-[0_0_15px_rgba(255,0,255,0.7)] neon-flicker",
      className
    )}
  >
    {children}
  </button>
);

/* === FadeIn ===
   Smooth cyberpunk fade-in */
export const FadeIn: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="animate-fadeIn">{children}</div>
);