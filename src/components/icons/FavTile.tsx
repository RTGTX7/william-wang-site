"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/links";

function hueOf(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
  return h;
}

/**
 * Link tile icon: custom icon (data-URL/URL) → auto favicon via Google s2 →
 * deterministic letter tile fallback. No emoji, no broken-image flash.
 */
export default function FavTile({
  link,
  size = 28,
  rounded = 8,
}: {
  link: LinkItem;
  size?: number;
  rounded?: number;
}) {
  const [err, setErr] = useState(false);
  const domain = (() => {
    try {
      return new URL(link.url).hostname;
    } catch {
      return link.url;
    }
  })();

  if (link.icon && !err) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={link.icon}
        alt=""
        width={size}
        height={size}
        onError={() => setErr(true)}
        style={{
          width: size,
          height: size,
          borderRadius: rounded,
          objectFit: "cover",
          flexShrink: 0,
        }}
      />
    );
  }
  if (!err) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
        alt=""
        width={size}
        height={size}
        onError={() => setErr(true)}
        style={{
          width: size,
          height: size,
          borderRadius: rounded,
          background: "rgba(255,255,255,0.08)",
          flexShrink: 0,
        }}
      />
    );
  }
  const h = hueOf(link.id);
  return (
    <span
      aria-hidden
      style={{
        width: size,
        height: size,
        borderRadius: rounded,
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        fontSize: size * 0.46,
        fontWeight: 600,
        color: `hsl(${h} 60% 78%)`,
        background: `hsl(${h} 45% 45% / 0.28)`,
        border: `1px solid hsl(${h} 50% 60% / 0.25)`,
      }}
    >
      {link.name.slice(0, 1).toUpperCase()}
    </span>
  );
}