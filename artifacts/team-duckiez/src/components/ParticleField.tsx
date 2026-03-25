import { useRef, useMemo, memo, Component, ReactNode, useState, useEffect } from "react";

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {}
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const CssParticles = memo(() => {
  const particles = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2.5 + 0.8,
        opacity: Math.random() * 0.45 + 0.08,
        duration: Math.random() * 10 + 5,
        delay: Math.random() * 8,
      })),
    []
  );

  return (
    <div className="particle-overlay" aria-hidden="true">
      <style>{`
        @keyframes pdrift {
          0%,100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-12px) translateX(-6px); }
          75% { transform: translateY(-25px) translateX(4px); }
        }
      `}</style>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: "50%",
            background: "#F3D066",
            opacity: p.opacity,
            animation: `pdrift ${p.duration}s ${p.delay}s ease-in-out infinite`,
            pointerEvents: "none",
          }}
        />
      ))}
    </div>
  );
});
CssParticles.displayName = "CssParticles";

function R3FCanvas({ mouse }: { mouse: React.MutableRefObject<[number, number]> }) {
  const [hasError, setHasError] = useState(false);
  const [r3fLoaded, setR3fLoaded] = useState(false);
  const [R3FModule, setR3FModule] = useState<{
    Canvas: typeof import("@react-three/fiber").Canvas;
    useFrame: typeof import("@react-three/fiber").useFrame;
  } | null>(null);

  useEffect(() => {
    import("@react-three/fiber")
      .then((mod) => {
        setR3FModule({ Canvas: mod.Canvas, useFrame: mod.useFrame });
        setR3fLoaded(true);
      })
      .catch(() => setHasError(true));
  }, []);

  if (hasError || !r3fLoaded || !R3FModule) return null;

  const { Canvas } = R3FModule;

  return (
    <div className="particle-overlay">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 65 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: false }}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => gl.setClearAlpha(0)}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#F3D066" />
        <ParticlesScene mouse={mouse} useFrame={R3FModule.useFrame} />
      </Canvas>
    </div>
  );
}

function ParticlesScene({
  mouse,
  useFrame,
}: {
  mouse: React.MutableRefObject<[number, number]>;
  useFrame: typeof import("@react-three/fiber").useFrame;
}) {
  const THREE = useRef<typeof import("three") | null>(null);
  const [threeLoaded, setThreeLoaded] = useState(false);
  const meshRef = useRef<import("three").Points>(null!);
  const count = 1600;

  useEffect(() => {
    import("three").then((mod) => {
      THREE.current = mod;
      setThreeLoaded(true);
    });
  }, []);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
      const g = Math.random();
      col[i * 3] = 0.85 + g * 0.15;
      col[i * 3 + 1] = 0.72 + g * 0.2;
      col[i * 3 + 2] = 0.1 + g * 0.25;
    }
    return [pos, col];
  }, []);

  useFrame(({ clock }) => {
    if (!threeLoaded || !meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.04 + mouse.current[0] * 0.12;
    meshRef.current.rotation.x = Math.sin(t * 0.025) * 0.15 - mouse.current[1] * 0.08;
  });

  if (!threeLoaded) return null;

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

interface ParticleFieldProps {
  mouse: React.MutableRefObject<[number, number]>;
}

const ParticleField = memo(({ mouse }: ParticleFieldProps) => {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setWebglSupported(!!gl);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (webglSupported === null) return null;

  if (!webglSupported) {
    return <CssParticles />;
  }

  return (
    <WebGLErrorBoundary fallback={<CssParticles />}>
      <R3FCanvas mouse={mouse} />
    </WebGLErrorBoundary>
  );
});

ParticleField.displayName = "ParticleField";
export default ParticleField;
