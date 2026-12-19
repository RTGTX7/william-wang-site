"use client";

import { useStore } from "@/lib/store";

/**
 * Ambient layer: three drifting aurora blobs + a faint star dust grid.
 * Adapted from the Aceternity UI "aurora background" pattern, restyled to
 * the palette of this site; theme-aware (deep-space vs. frosted light).
 */
export default function AuroraBackground() {
  const { store } = useStore();
  const light = store.theme === "light";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base gradient wash */}
      <div
        className="absolute inset-0"
        style={{
          background: light
            ? "radial-gradient(120% 90% at 70% -10%, #e3e9fb 0%, transparent 55%)," +
              "radial-gradient(90% 70% at 10% 110%, #e9ecf6 0%, transparent 60%)," +
              "linear-gradient(180deg, #f5f5f7 0%, #eff1f6 100%)"
            : "radial-gradient(120% 90% at 70% -10%, #10142a 0%, transparent 55%)," +
              "radial-gradient(90% 70% at 10% 110%, #0b1020 0%, transparent 60%)," +
              "linear-gradient(180deg, #05060a 0%, #070a12 100%)",
        }}
      />
      {/* aurora blobs */}
      <div
        className="aurora-blob"
        style={{
          top: "-18%",
          left: "-10%",
          width: "58vw",
          height: "58vw",
          background: `radial-gradient(circle, rgba(96,124,246,${light ? 0.16 : 0.3}), transparent 62%)`,
          animation: "aurora-a 26s ease-in-out infinite",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          top: "22%",
          right: "-16%",
          width: "52vw",
          height: "52vw",
          background: `radial-gradient(circle, rgba(139,124,246,${light ? 0.13 : 0.24}), transparent 60%)`,
          animation: "aurora-b 32s ease-in-out infinite",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          bottom: "-24%",
          left: "26%",
          width: "46vw",
          height: "46vw",
          background: `radial-gradient(circle, rgba(64,180,220,${light ? 0.1 : 0.16}), transparent 62%)`,
          animation: "aurora-c 38s ease-in-out infinite",
        }}
      />
      {/* star dust */}
      <div
        className="absolute inset-0"
        style={{
          opacity: light ? 0.08 : 0.16,
          backgroundImage:
            "radial-gradient(1px 1px at 22% 31%, #fff 40%, transparent 41%)," +
            "radial-gradient(1px 1px at 68% 12%, #dfe6ff 40%, transparent 41%)," +
            "radial-gradient(1.4px 1.4px at 84% 62%, #fff 40%, transparent 41%)," +
            "radial-gradient(1px 1px at 41% 78%, #cdd6ff 40%, transparent 41%)," +
            "radial-gradient(1px 1px at 12% 62%, #fff 40%, transparent 41%)," +
            "radial-gradient(1.2px 1.2px at 55% 44%, #e8ecff 40%, transparent 41%)",
          backgroundSize:
            "900px 700px, 1100px 800px, 1300px 900px, 1000px 760px, 1200px 840px, 950px 720px",
        }}
      />
    </div>
  );
}