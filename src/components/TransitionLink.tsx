import type { AnchorHTMLAttributes, ReactNode } from "react";

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

/**
 * Internal link that opts into the page-transition curtain.
 *
 * This is intentionally a plain anchor with no React state: it renders as a
 * server component everywhere and `TransitionProvider` intercepts the click
 * once, at the document level, through `data-transition-link`. That keeps
 * dozens of links out of the client bundle without losing the animation.
 */
export default function TransitionLink({
  href,
  children,
  ...rest
}: Props) {
  return (
    <a href={href} data-transition-link="" {...rest}>
      {children}
    </a>
  );
}
