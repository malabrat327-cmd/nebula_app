import { useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

import marsTextureUrl from "../../2k_mars.jpg";

// =====================================
// ПЛАНЕТА НА ЗАДНЕМ ПЛАНЕ
// =====================================

function Planet() {
  const planet = useRef();

  const texture = useLoader(
    THREE.TextureLoader,
    marsTextureUrl
  );

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  useFrame((state, delta) => {
    if (planet.current) {
      planet.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <group position={[0, 2.3, -5]}>
      <mesh ref={planet}>
        <sphereGeometry args={[2.8, 64, 64]} />

        <meshStandardMaterial
          map={texture}
          roughness={1}
        />
      </mesh>

      <mesh scale={1.045}>
        <sphereGeometry args={[2.8, 48, 48]} />

        <meshBasicMaterial
          color="#328bff"
          transparent
          opacity={0.17}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

// =====================================
// ЭНЕРГЕТИЧЕСКОЕ КОЛЬЦО
// =====================================

function EnergyRing({ radius, thickness, color, speed = 0 }) {
  const ring = useRef();

  useFrame((state, delta) => {
    if (ring.current) {
      ring.current.rotation.y += delta * speed;
    }
  });

  return (
    <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry
        args={[radius, thickness, 8, 96]}
      />

      <meshBasicMaterial
        color={color}
      />
    </mesh>
  );
}

// =====================================
// КОСМИЧЕСКАЯ СТАНЦИЯ NEBULA
// =====================================

function SpaceStation() {
  const station = useRef();

  useFrame((state) => {
    if (station.current) {
      station.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.12) * 0.025;
    }
  });

  return (
    <group
      ref={station}
      position={[0, -0.85, 0]}
      scale={1.15}
    >

      {/* ОСНОВАНИЕ */}

      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[1.9, 2.2, 0.35, 48]} />

        <meshStandardMaterial
          color="#172943"
          metalness={0.85}
          roughness={0.3}
        />
      </mesh>

      {/* НИЖНЕЕ СВЕТОВОЕ КОЛЬЦО */}

      <EnergyRing
        radius={2.05}
        thickness={0.035}
        color="#168dff"
        speed={0.04}
      />

      {/* ВТОРОЙ УРОВЕНЬ */}

      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[1.55, 1.8, 0.28, 48]} />

        <meshStandardMaterial
          color="#263e60"
          metalness={0.9}
          roughness={0.28}
        />
      </mesh>

      <EnergyRing
        radius={1.72}
        thickness={0.045}
        color="#16dfff"
        speed={-0.03}
      />

      {/* ЦЕНТРАЛЬНАЯ БАШНЯ */}

      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.55, 0.85, 1.4, 16]} />

        <meshStandardMaterial
          color="#526783"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* ВЕРХНЯЯ ПЛАТФОРМА */}

      <mesh position={[0, 1.55, 0]}>
        <cylinderGeometry args={[1.05, 0.9, 0.22, 48]} />

        <meshStandardMaterial
          color="#243c60"
          metalness={0.9}
          roughness={0.3}
        />
      </mesh>

      <EnergyRing
        radius={1.03}
        thickness={0.035}
        color="#00cfff"
        speed={0.05}
      />

      {/* ВЕРХНЯЯ БАШНЯ */}

      <mesh position={[0, 2.05, 0]}>
        <cylinderGeometry args={[0.24, 0.38, 0.9, 12]} />

        <meshStandardMaterial
          color="#9cb5d6"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* АНТЕННА */}

      <mesh position={[0, 2.7, 0]}>
        <cylinderGeometry args={[0.025, 0.035, 0.5, 8]} />

        <meshStandardMaterial color="#d4e7ff" />
      </mesh>

      <mesh position={[0, 2.96, 0]}>
        <sphereGeometry args={[0.09, 12, 12]} />

        <meshBasicMaterial color="#ffb943" />
      </mesh>

      {/* СОЛНЕЧНЫЕ ПАНЕЛИ */}

      {[-1, 1].map((side) => (
        <group
          key={side}
          position={[side * 1.45, 0.9, 0]}
        >
          <mesh>
            <boxGeometry args={[0.95, 0.07, 0.55]} />

            <meshStandardMaterial
              color="#142f65"
              metalness={0.9}
              roughness={0.25}
              emissive="#0755bb"
              emissiveIntensity={0.5}
            />
          </mesh>

          <mesh position={[0, 0.05, 0]}>
            <boxGeometry args={[0.85, 0.015, 0.45]} />

            <meshBasicMaterial color="#168cff" />
          </mesh>

          <mesh position={[0, -0.13, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.2, 8]} />

            <meshStandardMaterial color="#91b6dc" />
          </mesh>
        </group>
      ))}

      {/* СВЕТОВЫЕ ОКНА */}

      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 0.62,
              0.85,
              Math.sin(angle) * 0.62
            ]}
          >
            <boxGeometry args={[0.11, 0.35, 0.04]} />

            <meshBasicMaterial
              color={i % 3 === 0 ? "#ffbd4a" : "#19cfff"}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// =====================================
// ДОБЫВАЮЩИЕ КРИСТАЛЛЫ
// =====================================

function Crystal({ position, scale = 1, color = "#b52cff" }) {
  const crystal = useRef();

  useFrame((state) => {
    if (!crystal.current) return;

    crystal.current.rotation.y =
      state.clock.elapsedTime * 0.4;

    crystal.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * 1.3) * 0.035;
  });

  return (
    <group
      ref={crystal}
      position={position}
      scale={scale}
    >
      <mesh>
        <octahedronGeometry args={[0.42, 0]} />

        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.4}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>

      <mesh scale={0.55} position={[0.32, 0.05, 0]}>
        <octahedronGeometry args={[0.42, 0]} />

        <meshBasicMaterial color="#ec6cff" />
      </mesh>

      <mesh scale={0.48} position={[-0.3, -0.12, 0]}>
        <octahedronGeometry args={[0.42, 0]} />

        <meshBasicMaterial color="#7e43ff" />
      </mesh>
    </group>
  );
}

// =====================================
// ДОБЫВАЮЩИЙ РОБОТ
// =====================================

function MiningRobot({ position }) {
  const arm = useRef();

  useFrame((state) => {
    if (arm.current) {
      arm.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.65) * 0.12;
    }
  });

  return (
    <group position={position}>

      {/* КОРПУС */}

      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.65, 0.42, 0.55]} />

        <meshStandardMaterial
          color="#263a58"
          metalness={0.85}
          roughness={0.3}
        />
      </mesh>

      {/* ОПОРЫ */}

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.28, -0.28, 0]}
        >
          <cylinderGeometry args={[0.07, 0.09, 0.3, 8]} />

          <meshStandardMaterial color="#899db8" />
        </mesh>
      ))}

      {/* РОБОТИЗИРОВАННАЯ РУКА */}

      <group ref={arm} position={[0, 0.2, 0]}>

        <mesh position={[0.32, 0.35, 0]}>
          <boxGeometry args={[0.65, 0.13, 0.13]} />

          <meshStandardMaterial
            color="#d58a35"
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>

        <mesh position={[0.65, 0.68, 0]}>
          <boxGeometry args={[0.12, 0.7, 0.12]} />

          <meshStandardMaterial
            color="#d58a35"
            metalness={0.8}
          />
        </mesh>

        <mesh position={[0.65, 1.04, 0]}>
          <sphereGeometry args={[0.16, 12, 12]} />

          <meshBasicMaterial color="#22dfff" />
        </mesh>
      </group>

      {/* СВЕТОВОЙ ДАТЧИК */}

      <mesh position={[0, 0.27, 0.29]}>
        <sphereGeometry args={[0.09, 12, 12]} />

        <meshBasicMaterial color="#00eaff" />
      </mesh>
    </group>
  );
}

// =====================================
// КОСМИЧЕСКИЙ КОРАБЛЬ
// =====================================

function Ship({ position, speed = 1, scale = 1 }) {
  const ship = useRef();

  useFrame((state) => {
    if (!ship.current) return;

    ship.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * speed) * 0.08;

    ship.current.rotation.z =
      Math.sin(state.clock.elapsedTime * speed) * 0.025;
  });

  return (
    <group
      ref={ship}
      position={position}
      scale={scale}
    >
      {/* КОРПУС */}

      <mesh rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.2, 0.9, 10]} />

        <meshStandardMaterial
          color="#9eb6d6"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* КРЫЛЬЯ */}

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[0, side * 0.17, 0]}
          rotation={[0, 0, side * 0.15]}
        >
          <boxGeometry args={[0.38, 0.045, 0.35]} />

          <meshStandardMaterial
            color="#234c83"
            metalness={0.8}
          />
        </mesh>
      ))}

      {/* ДВИГАТЕЛИ */}

      <mesh position={[-0.5, 0, 0]}>
        <sphereGeometry args={[0.11, 12, 12]} />

        <meshBasicMaterial color="#00bfff" />
      </mesh>

      <mesh position={[-0.59, 0, 0]}>
        <sphereGeometry args={[0.055, 8, 8]} />

        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

// =====================================
// АСТЕРОИДЫ
// =====================================

function Asteroid({ position, scale = 1, speed = 0.1 }) {
  const asteroid = useRef();

  useFrame((state, delta) => {
    if (asteroid.current) {
      asteroid.current.rotation.x += delta * speed;
      asteroid.current.rotation.y += delta * speed * 0.7;
    }
  });

  return (
    <mesh
      ref={asteroid}
      position={position}
      scale={scale}
    >
      <dodecahedronGeometry args={[0.4, 1]} />

      <meshStandardMaterial
        color="#48536b"
        roughness={1}
        flatShading
      />
    </mesh>
  );
}

// =====================================
// ГЛАВНАЯ СЦЕНА
// =====================================

function Scene() {
  return (
    <>
      <color
        attach="background"
        args={["#020717"]}
      />

      <fog
        attach="fog"
        args={["#020717", 8, 22]}
      />

      {/* ОСВЕЩЕНИЕ */}

      <ambientLight intensity={0.75} />

      <directionalLight
        position={[4, 6, 5]}
        intensity={2}
        color="#a9d4ff"
      />

      <directionalLight
        position={[-5, 2, -3]}
        intensity={1.2}
        color="#9c4dff"
      />

      {/* ЗВЁЗДЫ */}

      <Stars
        radius={60}
        depth={40}
        count={650}
        factor={2}
        saturation={0.8}
        fade
        speed={0.12}
      />

      {/* ПЛАНЕТА */}

      <Planet />

      {/* СТАНЦИЯ */}

      <SpaceStation />

      {/* КРИСТАЛЛЫ */}

      <Crystal
        position={[-2.1, -1.45, 0.2]}
        scale={1.3}
      />

      <Crystal
        position={[2.05, -1.3, 0.1]}
        scale={1.1}
        color="#8c45ff"
      />

      <Crystal
        position={[0.3, -1.65, 1.2]}
        scale={1.5}
        color="#e052ff"
      />

      <Crystal
        position={[-1.4, -0.85, 1.2]}
        scale={0.7}
        color="#21dfff"
      />

      {/* ДОБЫВАЮЩИЕ РОБОТЫ */}

      <MiningRobot position={[-2.1, -1.55, 0.6]} />

      <MiningRobot position={[2.05, -1.55, 0.6]} />

      {/* КОРАБЛИ */}

      <Ship
        position={[-2.4, 1.25, 0.2]}
        speed={0.8}
        scale={0.8}
      />

      <Ship
        position={[2.3, 1.5, -0.5]}
        speed={1.1}
        scale={0.55}
      />

      <Ship
        position={[0.5, 2.6, -1]}
        speed={0.6}
        scale={0.45}
      />

      {/* АСТЕРОИДЫ */}

      <Asteroid
        position={[-3, 0.4, -1]}
        scale={0.8}
      />

      <Asteroid
        position={[3, 0.7, -1.5]}
        scale={0.65}
        speed={0.16}
      />

      <Asteroid
        position={[2.7, -1.5, -1]}
        scale={0.5}
        speed={0.12}
      />

      <Asteroid
        position={[-2.8, -1.8, -0.5]}
        scale={0.6}
      />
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
          position: [0, 0.35, 8],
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
