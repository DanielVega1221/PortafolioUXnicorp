import type { CSSProperties, ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Scroll reveal wrapper.
 *
 * It is a plain server component now: it only emits the `reveal` class, and the
 * single `RevealEngine` in the shell observes it. No hooks, no state, no motion
 * library in the bundle.
 */
export default function AnimateIn({ children, delay = 0, className, style }: Props) {
  return (
    <div
      className={className ? `reveal ${className}` : "reveal"}
      style={
        {
          width: "100%",
          ...style,
          "--reveal-delay": `${delay}s`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
