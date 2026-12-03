import { useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

// ЗАГРУЗКА ТЕКСТУРЫ МАРСА ИЗ КОРНЯ РЕПОЗИТОРИЯ
import marsTextureUrl from "../../2k_mars.jpg";

// =====================================
// ПЛАНЕТА МАРС
// =====================================

function Planet() {
  const planet = useRef();
  const atmosphere = useRef();

  const marsTexture = useLoader(
    THREE.TextureLoader,
    marsTextureUrl
  );

  marsTexture.colorSpace = THREE.SRGBColorSpace;
  marsTexture.anisotropy = 4;

  useFrame((state, delta) => {
    if (planet.current) {
      planet.current.rotation.y += delta * 0.08;
    }

    if (atmosphere.current) {
      atmosphere.current.rotation.y -= delta * 0.025;
    }
  });

  return (
    <group>
      {/* ПОВЕРХНОСТЬ МАРСА */}
      <mesh
        ref={planet}
        position={[0, -0.1, 0]}
      >
        <sphereGeometry args={[1.65, 64, 64]} />

        <meshStandardMaterial
          map={marsTexture}
          roughness={0.96}
          metalness={0}
        />
      </mesh>

      {/* АТМОСФЕРА */}
      <mesh
        ref={atmosphere}
        scale={1.07}
      >
        <sphereGeometry args={[1.65, 32, 32]} />

        <meshBasicMaterial
          color="#ff713c"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
        />
      </mesh>

      {/* ЭНЕРГЕТИЧЕСКОЕ КОЛЬЦО */}
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.15, 0.025, 6, 48]} />
        <meshBasicMaterial color="#35cfff" />
      </mesh>
    </group>
  );
}

// =====================================
// КРИСТАЛЛЫ
// =====================================

function Crystal({ position, color, scale = 1 }) {
  const crystal = useRef();

  useFrame((state) => {
    if (!crystal.current) return;

    crystal.current.rotation.y =
      state.clock.elapsedTime * 0.5;

    crystal.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime) * 0.04;
  });

  return (
    <mesh
      ref={crystal}
      position={position}
      scale={scale}
    >
      <octahedronGeometry args={[0.25, 0]} />

      <meshBasicMaterial color={color} />
    </mesh>
  );
}

// =====================================
// ДОБЫВАЮЩИЙ ДРОН
// =====================================

function Drone({ position, speed = 1 }) {
  const drone = useRef();

  useFrame((state) => {
    if (!drone.current) return;

    drone.current.position.x =
      position[0] +
      Math.sin(state.clock.elapsedTime * speed) * 0.2;

    drone.current.position.y =
      position[1] +
      Math.cos(state.clock.elapsedTime * speed) * 0.12;

    drone.current.rotation.y =
      Math.sin(state.clock.elapsedTime * speed) * 0.3;
  });

  return (
    <group ref={drone} position={position}>
      {/* КОРПУС */}
      <mesh>
        <boxGeometry args={[0.3, 0.15, 0.25]} />

        <meshStandardMaterial
          color="#879fca"
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>

      {/* ЭНЕРГЕТИЧЕСКИЙ ОГОНЁК */}
      <mesh position={[0, 0, 0.15]}>
        <sphereGeometry args={[0.055, 8, 8]} />

        <meshBasicMaterial color="#00eaff" />
      </mesh>

      {/* БОКОВЫЕ МОДУЛИ */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.23, 0, 0]}
        >
          <boxGeometry args={[0.15, 0.025, 0.1]} />

          <meshBasicMaterial color="#536cff" />
        </mesh>
      ))}
    </group>
  );
}

// =====================================
// КОСМИЧЕСКАЯ СТАНЦИЯ
// =====================================

function SpaceStation() {
  const station = useRef();

  useFrame((state) => {
    if (station.current) {
      station.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
    }
  });

  return (
    <group
      ref={station}
      position={[2.7, 1.2, -0.8]}
    >
      {/* ЦЕНТРАЛЬНЫЙ МОДУЛЬ */}
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, 0.4, 8]} />

        <meshStandardMaterial
          color="#7189ae"
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>

      {/* ЭНЕРГЕТИЧЕСКОЕ КОЛЬЦО */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.55, 0.035, 6, 32]} />

        <meshBasicMaterial color="#20cfff" />
      </mesh>

      {/* СОЛНЕЧНЫЕ ПАНЕЛИ */}
      <mesh position={[0.65, 0, 0]}>
        <boxGeometry args={[0.65, 0.045, 0.25]} />

        <meshStandardMaterial color="#304b78" />
      </mesh>

      <mesh position={[-0.65, 0, 0]}>
        <boxGeometry args={[0.65, 0.045, 0.25]} />

        <meshStandardMaterial color="#304b78" />
      </mesh>
    </group>
  );
}

// =====================================
// ОСНОВНАЯ КОСМИЧЕСКАЯ СЦЕНА
// =====================================

function Scene() {
  return (
    <>
      <color
        attach="background"
        args={["#030817"]}
      />

      <fog
        attach="fog"
        args={["#030817", 9, 20]}
      />

      {/* ОСВЕЩЕНИЕ */}
      <ambientLight intensity={0.65} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={1.8}
        color="#a5caff"
      />

      {/* ЗВЁЗДНОЕ НЕБО */}
      <Stars
        radius={60}
        depth={30}
        count={450}
        factor={2}
        saturation={0.5}
        fade
        speed={0.15}
      />

      {/* МАРС */}
      <Planet />

      {/* КРИСТАЛЛЫ */}
      <Crystal
        position={[-2.2, 0.3, 0.5]}
        color="#00eaff"
        scale={1.1}
      />

      <Crystal
        position={[2.1, -0.7, 0.4]}
        color="#a65aff"
        scale={0.8}
      />

      <Crystal
        position={[-1.8, -1.3, 0.8]}
        color="#ffd45c"
        scale={0.7}
      />

      {/* ДРОНЫ */}
      <Drone
        position={[2.5, 0.8, 1]}
        speed={0.8}
      />

      <Drone
        position={[-2.5, 1.4, -0.5]}
        speed={0.6}
      />

      {/* СТАНЦИЯ */}
      <SpaceStation />
    </>
  );
}

// =====================================
// ГЛАВНЫЙ КОМПОНЕНТ
// =====================================

export default function SpaceScene() {
  return (
    <div className="space-scene">
      <Canvas
        camera={{
          position: [0, 0.5, 7],
          fov: 45
        }}
        dpr={1}
        frameloop="always"
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: "low-power",
          failIfMajorPerformanceCaveat: false
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
