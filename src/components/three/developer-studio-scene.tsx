"use client";

import * as React from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";
import {
  PROJECTS,
  getPrimaryScreenshot,
  type ProjectItem,
  type ProjectSlug,
} from "@/data/projects";
import {
  PROJECT_ACCENTS,
  createLaptopTexture,
  createMonitorTexture,
  createPanelTexture,
} from "@/components/three/studio-textures";

interface DeveloperStudioSceneProps {
  activeProjectSlug: ProjectSlug;
  onSelectProject: (slug: ProjectSlug) => void;
  isAnimating: boolean;
}

const KEY_COLS = 13;
const KEY_ROWS = 4;
const KEY_COUNT = KEY_COLS * KEY_ROWS;

/** Responsive camera framing so the studio fills mobile & desktop cleanly. */
function ResponsiveCameraRig({ isAnimating }: { isAnimating: boolean }) {
  const size = useThree((state) => state.size);
  const basePos = React.useMemo(() => new THREE.Vector3(3.35, 2.75, 4.45), []);
  const targetLook = React.useMemo(() => new THREE.Vector3(0, 0.38, -0.08), []);

  useFrame((state) => {
    if (!isAnimating) return;

    const aspect = size.width / Math.max(1, size.height);
    const isNarrow = size.width < 480;
    const scaleFactor = isNarrow
      ? 1.06
      : aspect < 0.9
        ? 1.16
        : aspect < 1.15
          ? 1.08
          : 1.02;

    const scrollRatio = Math.min(
      1,
      (typeof window !== "undefined" ? window.scrollY : 0) / 760,
    );

    const desiredX =
      basePos.x * scaleFactor + state.pointer.x * 0.42 - scrollRatio * 0.48;
    const desiredY =
      basePos.y * scaleFactor + state.pointer.y * 0.24 + scrollRatio * 0.38;
    const desiredZ =
      basePos.z * scaleFactor + scrollRatio * 0.32;

    const cam = state.camera;
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, desiredX, 0.06);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, desiredY, 0.06);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, desiredZ, 0.06);
    cam.lookAt(targetLook);
  });

  return null;
}

/** Instanced sculpted pearl-white keyboard keycaps (single draw call). */
function KeyboardKeycaps({ accent }: { accent: string }) {
  const meshRef = React.useRef<THREE.InstancedMesh>(null);
  const dummy = React.useMemo(() => new THREE.Object3D(), []);

  React.useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const color = new THREE.Color();
    let idx = 0;
    for (let r = 0; r < KEY_ROWS; r++) {
      for (let c = 0; c < KEY_COLS; c++) {
        const x = (c - (KEY_COLS - 1) / 2) * 0.072;
        const z = (r - (KEY_ROWS - 1) / 2) * 0.072;
        dummy.position.set(x, 0.022, z);
        dummy.scale.set(0.056, 0.016, 0.056);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);

        // Subtle indigo accents for Esc and Enter positions
        const isAccent = (r === 0 && c === 0) || (r === 2 && c === KEY_COLS - 1);
        color.set(isAccent ? accent : r === 3 && c >= 4 && c <= 8 ? "#E2E8F0" : "#FFFFFF");
        mesh.setColorAt(idx, color);
        idx++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [accent, dummy]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, KEY_COUNT]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial roughness={0.42} metalness={0.05} />
    </instancedMesh>
  );
}

/** Subtle architectural glass panel with crisp verified metadata texture. */
function FloatingGlassPanel({
  position,
  rotation,
  width,
  height,
  eyebrow,
  headline,
  caption,
  accent,
  phase,
  isAnimating,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  width: number;
  height: number;
  eyebrow: string;
  headline: string;
  caption: string;
  accent: string;
  phase: number;
  isAnimating: boolean;
}) {
  const groupRef = React.useRef<THREE.Group>(null);
  const elapsedRef = React.useRef(phase);

  const texture = React.useMemo(
    () => createPanelTexture(eyebrow, headline, caption, accent),
    [eyebrow, headline, caption, accent],
  );

  React.useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame((_, rawDelta) => {
    const group = groupRef.current;
    if (!group || !isAnimating) return;
    const delta = Math.min(rawDelta, 0.05);
    elapsedRef.current += delta;
    group.position.y =
      position[1] + Math.sin(elapsedRef.current * 1.15) * 0.055;
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Frosted glass backplate */}
      <RoundedBox
        args={[width + 0.06, height + 0.06, 0.024]}
        radius={0.032}
        smoothness={4}
      >
        <meshPhysicalMaterial
          color="#FFFFFF"
          roughness={0.14}
          metalness={0.06}
          transparent
          opacity={0.78}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </RoundedBox>
      {/* Crisp verified typography plane */}
      <mesh position={[0, 0, 0.015]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Tiny hovering AI prism nodding to AP — Intelligent Systems. */
function MiniAIPrism({
  accent,
  isAnimating,
}: {
  accent: string;
  isAnimating: boolean;
}) {
  const ref = React.useRef<THREE.Mesh>(null);
  const ringRef = React.useRef<THREE.Mesh>(null);
  const elapsedRef = React.useRef(0);

  useFrame((_, rawDelta) => {
    if (!isAnimating) return;
    const delta = Math.min(rawDelta, 0.05);
    elapsedRef.current += delta;
    if (ref.current) {
      ref.current.rotation.y += delta * 0.45;
      ref.current.rotation.x = Math.sin(elapsedRef.current * 0.8) * 0.16;
      ref.current.position.y =
        0.34 + Math.sin(elapsedRef.current * 1.7) * 0.035;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.55;
    }
  });

  return (
    <group position={[1.28, 0.06, 0.52]}>
      {/* Brushed silver dock puck */}
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.18, 0.04, 32]} />
        <meshStandardMaterial
          color="#E2E8F0"
          metalness={0.55}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[0, 0.042, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.095, 0.115, 32]} />
        <meshBasicMaterial color={accent} transparent opacity={0.75} />
      </mesh>
      {/* Floating crystalline octahedron */}
      <mesh ref={ref} position={[0, 0.34, 0]}>
        <octahedronGeometry args={[0.125, 0]} />
        <meshPhysicalMaterial
          color={accent}
          roughness={0.14}
          metalness={0.25}
          clearcoat={1}
          emissive={accent}
          emissiveIntensity={0.28}
        />
      </mesh>
      {/* Delicate orbital ringlet */}
      <mesh ref={ringRef} position={[0, 0.34, 0]} rotation={[1.18, 0.2, 0]}>
        <torusGeometry args={[0.2, 0.007, 10, 48]} />
        <meshStandardMaterial
          color={accent}
          transparent
          opacity={0.62}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function StudioAssembly({
  project,
  onCycleProject,
  isAnimating,
}: {
  project: ProjectItem;
  onCycleProject: () => void;
  isAnimating: boolean;
}) {
  const rootRef = React.useRef<THREE.Group>(null);
  const monitorScreenRef = React.useRef<THREE.Mesh>(null);
  const entranceRef = React.useRef(0);
  const accent = PROJECT_ACCENTS[project.slug] ?? "#4F46E5";

  const fallbackMonitorTexture = React.useMemo(
    () => createMonitorTexture(project),
    [project],
  );
  const laptopTexture = React.useMemo(
    () => createLaptopTexture(project),
    [project],
  );

  // Async load genuine 16:10 application screenshot with graceful fallback
  const [loadedScreenshot, setLoadedScreenshot] = React.useState<{
    slug: ProjectSlug;
    texture: THREE.Texture;
  } | null>(null);

  const primaryScreenshot = React.useMemo(
    () => getPrimaryScreenshot(project),
    [project],
  );

  React.useEffect(() => {
    if (!primaryScreenshot?.src) return;
    let cancelled = false;
    let createdTexture: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      primaryScreenshot.src,
      (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = 4;
        tex.needsUpdate = true;
        createdTexture = tex;
        setLoadedScreenshot({ slug: project.slug, texture: tex });
      },
      undefined,
      () => {
        // Leave fallbackMonitorTexture active if image fails to load
        if (!cancelled) {
          setLoadedScreenshot((prev) =>
            prev?.slug === project.slug ? null : prev,
          );
        }
      },
    );

    return () => {
      cancelled = true;
      if (createdTexture) {
        createdTexture.dispose();
      }
    };
  }, [primaryScreenshot?.src, project.slug]);

  const monitorTexture =
    loadedScreenshot?.slug === project.slug
      ? loadedScreenshot.texture
      : fallbackMonitorTexture;

  // Brief subtle scale pop on screen when switching projects
  const screenSwitchRef = React.useRef(0.95);

  React.useEffect(() => {
    screenSwitchRef.current = 0.95;
  }, [project.slug]);

  React.useEffect(() => {
    return () => {
      fallbackMonitorTexture.dispose();
    };
  }, [fallbackMonitorTexture]);

  React.useEffect(() => {
    return () => {
      laptopTexture.dispose();
    };
  }, [laptopTexture]);

  React.useEffect(() => {
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const root = rootRef.current;
    if (root) {
      entranceRef.current = THREE.MathUtils.lerp(
        entranceRef.current,
        1,
        Math.min(1, delta * 5.2),
      );
      const scale = 0.88 + entranceRef.current * 0.12;
      root.scale.setScalar(scale);
      root.position.y = (1 - entranceRef.current) * -0.26;
    }

    const screen = monitorScreenRef.current;
    if (screen) {
      screenSwitchRef.current = THREE.MathUtils.lerp(
        screenSwitchRef.current,
        1,
        Math.min(1, delta * 9),
      );
      screen.scale.set(screenSwitchRef.current, screenSwitchRef.current, 1);
    }
  });

  const metricHeadline =
    project.metrics[0] != null
      ? project.metrics[0].value
      : project.stack.length.toString();
  const metricCaption =
    project.metrics[0] != null
      ? project.metrics[0].label
      : "verified core technologies";
  const repoShort = project.githubUrl.replace("https://github.com/atharva-0605/", "");

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      {/* === ARCHITECTURAL STUDIO DESK === */}
      <group>
        {/* Tabletop */}
        <RoundedBox
          args={[3.55, 0.11, 2.08]}
          radius={0.045}
          smoothness={4}
          position={[0, 0, 0]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.28}
            metalness={0.04}
            clearcoat={0.5}
            clearcoatRoughness={0.25}
          />
        </RoundedBox>

        {/* Soft chamfered slate rim beneath tabletop */}
        <RoundedBox
          args={[3.36, 0.04, 1.88]}
          radius={0.02}
          smoothness={2}
          position={[0, -0.072, 0]}
        >
          <meshStandardMaterial
            color="#E2E8F0"
            roughness={0.42}
            metalness={0.35}
          />
        </RoundedBox>

        {/* Four slim tapered anodized aluminum desk legs */}
        {[
          [-1.52, -0.62, -0.78],
          [1.52, -0.62, -0.78],
          [-1.52, -0.62, 0.78],
          [1.52, -0.62, 0.78],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <cylinderGeometry args={[0.042, 0.032, 1.12, 20]} />
            <meshStandardMaterial
              color="#CBD5E1"
              metalness={0.62}
              roughness={0.28}
            />
          </mesh>
        ))}

        {/* Satin indigo-mist desk mat */}
        <RoundedBox
          args={[1.82, 0.014, 0.92]}
          radius={0.018}
          smoothness={3}
          position={[0.14, 0.062, 0.36]}
          receiveShadow
        >
          <meshStandardMaterial color="#EEF2FF" roughness={0.85} />
        </RoundedBox>
      </group>

      {/* === PRIMARY WHITE/SILVER DESKTOP MONITOR === */}
      <group
        position={[0.16, 0.055, -0.46]}
        onClick={(e) => {
          e.stopPropagation();
          onCycleProject();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "";
        }}
      >
        {/* Weighted brushed silver base */}
        <RoundedBox
          args={[0.66, 0.03, 0.42]}
          radius={0.016}
          smoothness={3}
          position={[0, 0.015, 0.02]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#E2E8F0"
            metalness={0.68}
            roughness={0.24}
          />
        </RoundedBox>

        {/* Angled aluminum neck */}
        <RoundedBox
          args={[0.16, 0.56, 0.06]}
          radius={0.015}
          smoothness={3}
          position={[0, 0.28, -0.09]}
          rotation={[0.16, 0, 0]}
          castShadow
        >
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.72}
            roughness={0.24}
          />
        </RoundedBox>

        {/* Ultra-slim rounded pearl-white monitor housing (exact 16:10 display ratio) */}
        <group position={[0, 0.91, 0]}>
          <RoundedBox
            args={[2.1, 1.34, 0.075]}
            radius={0.05}
            smoothness={4}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#FFFFFF"
              roughness={0.18}
              metalness={0.1}
              clearcoat={0.95}
              clearcoatRoughness={0.1}
            />
          </RoundedBox>

          {/* Subtle slim silver inner bezel frame */}
          <RoundedBox
            args={[2.0, 1.255, 0.02]}
            radius={0.025}
            smoothness={3}
            position={[0, 0.004, 0.035]}
          >
            <meshStandardMaterial color="#E2E8F0" roughness={0.35} />
          </RoundedBox>

          {/* Genuine 16:10 screenshot display plane (1.92 x 1.20 = 1.60 exact) */}
          <mesh ref={monitorScreenRef} position={[0, 0.004, 0.048]}>
            <planeGeometry args={[1.92, 1.2]} />
            <meshBasicMaterial map={monitorTexture} toneMapped={false} />
          </mesh>

          {/* Minimal active accent status dot on bottom chin */}
          <mesh position={[0, -0.638, 0.04]}>
            <sphereGeometry args={[0.012, 12, 12]} />
            <meshBasicMaterial color={accent} />
          </mesh>
        </group>
      </group>

      {/* === SECONDARY OPEN LAPTOP (LEFT) === */}
      <group position={[-1.16, 0.055, 0.24]} rotation={[0, 0.48, 0]}>
        {/* Unibody aluminum base */}
        <RoundedBox
          args={[0.96, 0.034, 0.66]}
          radius={0.018}
          smoothness={3}
          position={[0, 0.017, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#E2E8F0"
            metalness={0.62}
            roughness={0.26}
          />
        </RoundedBox>
        {/* Recessed keyboard bed */}
        <mesh position={[0, 0.035, -0.06]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.82, 0.34]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.55} />
        </mesh>
        {/* Smooth trackpad */}
        <mesh position={[0, 0.0355, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.3, 0.16]} />
          <meshStandardMaterial color="#F1F5F9" roughness={0.25} metalness={0.2} />
        </mesh>
        {/* Hinged open display lid */}
        <group position={[0, 0.032, -0.32]} rotation={[-0.3, 0, 0]}>
          <RoundedBox
            args={[0.96, 0.6, 0.026]}
            radius={0.018}
            smoothness={3}
            position={[0, 0.3, 0]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#FFFFFF"
              roughness={0.2}
              metalness={0.18}
              clearcoat={0.85}
            />
          </RoundedBox>
          <mesh position={[0, 0.3, 0.016]}>
            <planeGeometry args={[0.88, 0.53]} />
            <meshBasicMaterial map={laptopTexture} toneMapped={false} />
          </mesh>
        </group>
      </group>

      {/* === MINIMAL WIRELESS KEYBOARD & PEBBLE MOUSE === */}
      <group position={[0.04, 0.068, 0.42]}>
        <RoundedBox
          args={[1.04, 0.026, 0.34]}
          radius={0.014}
          smoothness={3}
          position={[0, 0.01, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#E2E8F0"
            metalness={0.5}
            roughness={0.28}
          />
        </RoundedBox>
        <KeyboardKeycaps accent={accent} />
      </group>

      {/* Sculpted ergonomic pebble mouse */}
      <group position={[0.82, 0.072, 0.44]}>
        <mesh scale={[0.105, 0.052, 0.16]} castShadow receiveShadow>
          <sphereGeometry args={[1, 24, 18]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.2}
            metalness={0.06}
            clearcoat={0.95}
          />
        </mesh>
        <mesh position={[0, 0.046, -0.04]}>
          <boxGeometry args={[0.012, 0.014, 0.042]} />
          <meshBasicMaterial color={accent} />
        </mesh>
      </group>

      {/* === SUBTLE STUDIO ACCENTS === */}
      {/* Ceramic white mug on pale sky coaster */}
      <group position={[1.36, 0.055, -0.18]}>
        <mesh position={[0, 0.006, 0]} receiveShadow>
          <cylinderGeometry args={[0.145, 0.145, 0.012, 28]} />
          <meshStandardMaterial color="#E0F2FE" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.095, 0]} castShadow>
          <cylinderGeometry args={[0.092, 0.082, 0.17, 28]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.18}
            clearcoat={0.9}
          />
        </mesh>
        <mesh position={[0, 0.172, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.072, 0.088, 28]} />
          <meshBasicMaterial color={accent} transparent opacity={0.8} />
        </mesh>
        <mesh position={[0.098, 0.095, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.045, 0.011, 10, 20, Math.PI]} />
          <meshPhysicalMaterial color="#FFFFFF" roughness={0.2} clearcoat={0.8} />
        </mesh>
      </group>

      {/* Minimalist studio lamp (left back) */}
      <group position={[-1.42, 0.055, -0.62]}>
        <mesh position={[0, 0.018, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.17, 0.036, 28]} />
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.65}
            roughness={0.26}
          />
        </mesh>
        <mesh position={[0, 0.34, 0]} rotation={[0, 0, -0.18]} castShadow>
          <cylinderGeometry args={[0.016, 0.018, 0.68, 16]} />
          <meshStandardMaterial
            color="#E2E8F0"
            metalness={0.7}
            roughness={0.22}
          />
        </mesh>
        <mesh
          position={[0.12, 0.66, 0.08]}
          rotation={[0.35, -0.35, -0.55]}
          castShadow
        >
          <coneGeometry args={[0.12, 0.18, 28]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.25}
            clearcoat={0.8}
          />
        </mesh>
        <pointLight
          position={[0.18, 0.56, 0.14]}
          intensity={0.7}
          distance={2.6}
          color="#E0F2FE"
        />
      </group>

      {/* Hovering AI Core Prism */}
      <MiniAIPrism accent={accent} isAnimating={isAnimating} />

      {/* === FLOATING TRANSLUCENT GLASS APPLICATION PANELS === */}
      <FloatingGlassPanel
        position={[1.82, 1.54, -0.28]}
        rotation={[-0.08, -0.34, 0.02]}
        width={0.94}
        height={0.4}
        eyebrow={project.metrics.length > 0 ? "Verified Metric" : "Core Stack"}
        headline={metricHeadline}
        caption={metricCaption}
        accent={accent}
        phase={0.4}
        isAnimating={isAnimating}
      />

      <FloatingGlassPanel
        position={[-1.46, 1.38, -0.4]}
        rotation={[-0.06, 0.36, -0.02]}
        width={0.86}
        height={0.37}
        eyebrow="Repository"
        headline={project.title}
        caption={`atharva-0605/${repoShort}`}
        accent={accent}
        phase={2.1}
        isAnimating={isAnimating}
      />
    </group>
  );
}

export default function DeveloperStudioScene({
  activeProjectSlug,
  onSelectProject,
  isAnimating,
}: DeveloperStudioSceneProps) {
  const project =
    PROJECTS.find((item) => item.slug === activeProjectSlug) ?? PROJECTS[0];

  const handleCycleProject = React.useCallback(() => {
    const idx = PROJECTS.findIndex((item) => item.slug === activeProjectSlug);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    onSelectProject(next.slug);
  }, [activeProjectSlug, onSelectProject]);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop={isAnimating ? "always" : "demand"}
      camera={{ position: [3.45, 2.8, 4.55], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ background: "transparent" }}
      className="h-full w-full touch-pan-y"
    >
      {/* Clean daylight studio lighting with crisp monitor & desk contrast */}
      <ambientLight intensity={0.8} color="#F8FAFC" />
      <hemisphereLight args={["#E0F2FE", "#E2E8F0", 0.96]} />
      <directionalLight
        position={[5.8, 7.8, 5.2]}
        intensity={1.48}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-5.2, 3.2, -3.8]}
        intensity={0.68}
        color="#8B5CF6"
      />
      <directionalLight
        position={[0, -2, 4]}
        intensity={0.38}
        color="#BAE6FD"
      />

      {/* Offline procedural studio reflections */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[0, 6, 4]}
          scale={[10, 4, 1]}
          rotation={[Math.PI / 3, 0, 0]}
          color="#FFFFFF"
        />
        <Lightformer
          form="circle"
          intensity={1.7}
          position={[-6, 3, 2]}
          scale={5}
          color="#E0F2FE"
        />
        <Lightformer
          form="circle"
          intensity={1.4}
          position={[6, 1, 1]}
          scale={5}
          color="#EEF2FF"
        />
        <Lightformer
          form="ring"
          intensity={0.9}
          position={[0, -4, 0]}
          scale={10}
          rotation={[-Math.PI / 2, 0, 0]}
          color="#CBD5E1"
        />
      </Environment>

      <ResponsiveCameraRig isAnimating={isAnimating} />

      <Float
        speed={isAnimating ? 0.9 : 0}
        rotationIntensity={0.03}
        floatIntensity={0.08}
      >
        <StudioAssembly
          project={project}
          onCycleProject={handleCycleProject}
          isAnimating={isAnimating}
        />
      </Float>

      <ContactShadows
        position={[0, -1.19, 0]}
        opacity={0.22}
        scale={7.2}
        blur={2.6}
        far={3.5}
        frames={1}
        color="#334155"
      />
    </Canvas>
  );
}
