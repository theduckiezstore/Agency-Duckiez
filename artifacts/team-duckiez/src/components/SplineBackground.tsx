import { lazy, Suspense } from "react";
import { useInView } from "react-intersection-observer";
import SplineErrorBoundary from "./SplineErrorBoundary";

const Spline = lazy(() => import("@splinetool/react-spline"));

const SCENE_URL =
  "https://prod.spline.design/qbGyvC7asU5kJ6FqMz0zmha3/scene.splinecode";

interface SplineBackgroundProps {
  className?: string;
  style?: React.CSSProperties;
}

export default function SplineBackground({ className = "", style }: SplineBackgroundProps) {
  const { ref, inView } = useInView({
    rootMargin: "300px",
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: "none",
        ...style,
      }}
      aria-hidden="true"
    >
      {/* Static gradient shown immediately — eliminates layout shift */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 20% 40%, rgba(243,208,102,0.04) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(243,208,102,0.025) 0%, transparent 55%)",
          transition: "opacity 0.8s ease",
          opacity: inView ? 0 : 1,
          zIndex: 1,
        }}
      />

      {/* Spline — loads only when within 300px of viewport */}
      {inView && (
        <SplineErrorBoundary>
          <Suspense fallback={null}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                animation: "spline_fadein 1.2s ease forwards",
                opacity: 0,
                zIndex: 2,
              }}
            >
              <style>{`
                @keyframes spline_fadein {
                  from { opacity: 0; }
                  to   { opacity: 1; }
                }
              `}</style>
              <Spline
                scene={SCENE_URL}
                style={{ width: "100%", height: "100%", pointerEvents: "none" }}
              />
            </div>
          </Suspense>
        </SplineErrorBoundary>
      )}
    </div>
  );
}
