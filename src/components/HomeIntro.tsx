import Image from "next/image";

/**
 * Home intro curtain.
 *
 * It is intentionally a server component with zero JavaScript: the whole
 * timeline runs in CSS and the inline script in `AppShell` decides — before the
 * first paint — whether the curtain should exist for this visitor. That removes
 * the old flash (the hero painting first and the curtain covering it a frame
 * later) because the overlay is part of the very first paint.
 *
 * Timeline: 0–1.1s brand gesture, 1.1–1.66s curtain exit, then the page is free.
 * The hold at the start is deliberately generous: the logo/wordmark used to be
 * gone before they could be read.
 */
export default function HomeIntro() {
  return (
    <div className="home-intro" aria-hidden="true">
      <div className="home-intro__panel home-intro__panel--top" />
      <div className="home-intro__panel home-intro__panel--bottom" />

      <div className="home-intro__glow" />

      <div className="home-intro__content">
        <Image
          src="/brand/logo.png"
          alt=""
          width={759}
          height={840}
          unoptimized
          className="home-intro__logo"
        />
        <div className="home-intro__wordmark">
          <span>UXnicorp</span>
        </div>
        <span className="home-intro__tagline">Diseño · Desarrollo · Estrategia</span>
      </div>

      <div className="home-intro__progress" />
    </div>
  );
}
