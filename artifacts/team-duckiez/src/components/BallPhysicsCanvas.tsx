import { useEffect, useRef } from "react";
import { MagneticPhysics } from "../utils/magneticPhysics";

export default function BallPhysicsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const physicsRef = useRef<MagneticPhysics | null>(null);
  const animationRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      if (physicsRef.current) {
        physicsRef.current.width = canvas.width;
        physicsRef.current.height = canvas.height;
      }
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Initialize physics
    physicsRef.current = new MagneticPhysics(canvas.width, canvas.height, 90);

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (physicsRef.current) {
        physicsRef.current.setMouse(x, y);
      }
    };

    const handleMouseEnter = () => {
      if (physicsRef.current) {
        physicsRef.current.setMouseRepel(false);
      }
    };

    const handleMouseLeave = () => {
      if (physicsRef.current) {
        physicsRef.current.setMouse(-1000, -1000);
      }
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    // Animation loop
    const animate = () => {
      // Clear with fade
      ctx.fillStyle = "rgba(10, 15, 30, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw
      if (physicsRef.current) {
        physicsRef.current.update();
        physicsRef.current.draw(ctx);
      }

      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
      resizeObserver.disconnect();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "auto",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          opacity: 0.6,
        }}
      />
    </div>
  );
}
