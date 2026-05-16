"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type Props = Omit<ImageProps, "src"> & {
  src: string;
  fallback: string;
};

/**
 * Tries the local image at `src` first (e.g. /cakes/foo.jpg).
 * If it 404s — i.e. the user hasn't dropped in the real photo yet —
 * we transparently swap to the curated `fallback` URL so the site
 * always looks complete.
 */
export function CakeImage({ src, fallback, alt, ...rest }: Props) {
  const [current, setCurrent] = useState(src);

  return (
    <Image
      {...rest}
      src={current}
      alt={alt}
      onError={() => {
        if (current !== fallback) setCurrent(fallback);
      }}
    />
  );
}
