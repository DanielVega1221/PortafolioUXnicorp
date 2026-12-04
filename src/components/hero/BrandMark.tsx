import Image from "next/image";

type BrandMarkProps = {
  size?: number;
};

/**
 * Static brand mark. It used to keep a `useState` fallback for a missing
 * image; the asset is committed, so the mark is now a plain server component
 * and can be rendered from the hero without pulling React state into it.
 */
export function BrandMark({ size = 24 }: BrandMarkProps) {
  return (
    <Image
      src="/brand/logo-sm.png"
      alt=""
      width={120}
      height={133}
      className="object-contain"
      style={{ width: size, height: "auto" }}
      unoptimized
    />
  );
}
