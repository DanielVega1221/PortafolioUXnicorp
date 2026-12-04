"use client";

import { MouseEvent } from "react";
import TransitionLink from "@/components/TransitionLink";
import { trackEvent, type EventParams } from "@/lib/analytics";

type Props = React.ComponentProps<typeof TransitionLink> & {
  /** Event name fired on click. */
  event: string;
  /** Extra params merged into the event. */
  eventParams?: EventParams;
};

/**
 * TransitionLink + analytics. For use from server components where you can't
 * pass an onClick handler directly.
 */
export default function TrackedLink({
  event,
  eventParams,
  onClick,
  ...rest
}: Props) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    trackEvent(event, { destination: rest.href, ...eventParams });
    onClick?.(e);
  }

  return <TransitionLink {...rest} onClick={handleClick} />;
}
