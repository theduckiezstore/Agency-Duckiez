import { lazy, Suspense, useState } from "react";
import { useInView } from "react-intersection-observer";
import SplineErrorBoundary from "./SplineErrorBoundary";

const Spline = lazy(() => import("@splinetool/react-spline"));

const SCENE_URL =
  "https://prod.spline.design/qbGyvC7asU5kJ6FqMz0zmha3/scene.splinecode";

interface SplineBackgroundProps {
  /** Fill a positioned parent (default). Pass aspectRatio to use as a standalone block. */
  mode?: "fill" | "block";
  /** e.g. "16/9" — only used when mode="block" */
  aspectRatio?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Production-ready Spline background.
 *
 * Performance contract:
 *  - Code-split: Spline bundle is never in the main chunk (React.lazy)
 *  - Network-gated: scene download starts only when user is within 400 px (IntersectionObserver)
 *  - Layout-stable: placeholder matches container size at all times (no CLS)
 *  - Fault-tolerant: SplineErrorBoundary keeps the gradient if WebGL / scene fails
 */
export default function SplineBackground({
  mode = "fill",
  aspectRatio = "16/9",
  className = "",
  style,
}: SplineBackgroundProps) {
  const [sceneReady, setSceneReady] = useState(false);

  const { ref, inView } = useInView({
    rootMargin: "400px",  // start fetching 400 px before entering viewport
    triggerOnce: true,
  });

  const fillStyles: React.CSSProperties =
    mode === "fill"
      ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
      : { width: "100%", aspectRatio };

  return (
    <>
      <style>{`
        @keyframes spline-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes spline-fadein {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>

      <div
        ref={ref}
        className={className}
        aria-hidden="true"
        style={{
          ...fillStyles,
          overflow: "hidden",
          pointerEvents: "none",
          isolation: "isolate",
          ...style,
        }}
      >
        {/* ── Placeholder ─────────────────────────────────────────────
            Always rendered. Provides a stable bounding box (no CLS).
            Fades out once the Spline scene signals it is ready.       */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: sceneReady
              ? "transparent"
              : [
                  /* base: deep black */
                  "linear-gradient(160deg, #0A0A0A 0%, #111008 60%, #0A0A0A 100%)",
                  /* radial gold bloom */
                  "radial-gradient(ellipse 70% 55% at 25% 45%, rgba(212,175,55,0.07) 0%, transparent 65%)",
                  "radial-gradient(ellipse 50% 40% at 78% 65%, rgba(212,175,55,0.04) 0%, transparent 55%)",
                ].join(", "),
            zIndex: 1,
            transition: "opacity 1s ease",
            opacity: sceneReady ? 0 : 1,
          }}
        >
          {/* Shimmer sweep — visible only while scene is loading */}
          {!sceneReady && inView && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(105deg, transparent 30%, rgba(212,175,55,0.06) 50%, transparent 70%)",
                backgroundSize: "200% 100%",
                animation: "spline-shimmer 2.4s linear infinite",
              }}
            />
          )}
        </div>

        {/* ── Spline scene ─────────────────────────────────────────────
            Mounted only after scroll trigger fires (400 px gate).
            onLoad signals the scene is painted so placeholder fades.  */}
        {inView && (
          <SplineErrorBoundary>
            <Suspense fallback={null}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 2,
                  animation: "spline-fadein 1.4s ease forwards",
                  opacity: 0,
                }}
              >
                <Spline
                  scene={SCENE_URL}
                  onLoad={() => setSceneReady(true)}
                  style={{ width: "100%", height: "100%", pointerEvents: "none" }}
                />
              </div>
            </Suspense>
          </SplineErrorBoundary>
        )}
      </div>
    </>
  );
}
