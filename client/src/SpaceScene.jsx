import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Stars,
  Float,
  Sparkles,
  Environment
} from "@react-three/drei";
import * as THREE from "three";

/* PLANET */

function Planet() {
  const planet = useRef();
  const clouds = useRef();
  const rings = useRef();

  useFrame((state, delta) => {
    if (planet.current) {
      planet.current.rotation.y += delta * 0.045;
    }

    if (clouds.current) {
      clouds.current.rotation.y -= delta * 0.025;
    }

    if (rings.current) {
      rings.current.rotation.z += delta * 0.015;
    }
  });

  return (
    <group position={[0, -0.65, -1.1]}>

      {/* MAIN PLANET */}

      <mesh ref={planet}>
        <sphereGeometry args={[2.15, 96, 96]} />

        <meshStandardMaterial
          color="#123b70"
          metalness={0.3}
          roughness={0.8}
        />
      </mesh>

      {/* PLANET SURFACE DETAILS */}

      <mesh scale={[1.002, 1.002, 1.002]}>
        <sphereGeometry args={[2.15, 64, 64]} />

        <meshStandardMaterial
          color="#17619a"
          wireframe
          transparent
          opacity={0.055}
        />
      </mesh>

      {/* CLOUD LAYER */}

      <mesh ref={clouds} scale={1.012}>
        <sphereGeometry args={[2.15, 64, 64]} />

        <meshStandardMaterial
          color="#4c9bd8"
          transparent
          opacity={0.12}
          roughness={1}
          depthWrite={false}
        />
      </mesh>

      {/* ATMOSPHERE */}

      <mesh scale={1.075}>
        <sphereGeometry args={[2.15, 64, 64]} />

        <meshBasicMaterial
          color="#168cff"
          transparent
          opacity={0.17}
          side={THREE.BackSide}
        />
      </mesh>

      {/* ENERGY RINGS */}

      <group ref={rings}>

        <mesh rotation={[1.15, 0.25, 0.1]}>
          <torusGeometry args={[2.75, 0.025, 12, 160]} />

          <meshBasicMaterial color="#21cfff" />
        </mesh>

        <mesh rotation={[1.15, 0.25, 0.1]}>
          <torusGeometry args={[2.9, 0.009, 8, 160]} />

          <meshBasicMaterial color="#9c55ff" />
        </mesh>

        <mesh rotation={[1.15, 0.25, 0.1]}>
          <torusGeometry args={[3.05, 0.012, 8, 160]} />

          <meshBasicMaterial color="#e6b95b" />
        </mesh>

      </group>

      {/* PLANET LIGHT */}

      <pointLight
        position={[0, 1, 2]}
        color="#168bff"
        intensity={2}
        distance={7}
      />

    </group>
  );
}

/* SPACE STATION */

function Station() {
  const station = useRef();

  useFrame((state) => {
    if (station.current) {
      station.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
    }
  });

  return (
    <group
      ref={station}
      position={[1.15, -0.75, 1.35]}
      rotation={[0.2, -0.4, 0.1]}
    >

      {/* CENTRAL BODY */}

      <mesh>
        <cylinderGeometry args={[0.28, 0.38, 0.75, 12]} />

        <meshStandardMaterial
          color="#647d9e"
          metalness={0.95}
          roughness={0.22}
        />
      </mesh>

      {/* CENTRAL CORE */}

      <mesh position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.23, 24, 24]} />

        <meshStandardMaterial
          color="#1e9fff"
          emissive="#087bff"
          emissiveIntensity={2}
        />
      </mesh>

      {/* ROTATING ENERGY RING */}

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.55, 0.045, 12, 64]} />

        <meshStandardMaterial
          color="#16dfff"
          emissive="#00aaff"
          emissiveIntensity={2}
        />
      </mesh>

      {/* SOLAR PANELS */}

      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.85, 0, 0]}>

          <mesh>
            <boxGeometry args={[0.8, 0.06, 0.48]} />

            <meshStandardMaterial
              color="#183d72"
              metalness={0.9}
              roughness={0.25}
              emissive="#073a7a"
              emissiveIntensity={0.6}
            />
          </mesh>

          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[0.72, 0.012, 0.4]} />

            <meshBasicMaterial color="#20bfff" />
          </mesh>

          <pointLight
            color="#12bfff"
            intensity={0.5}
            distance={1.5}
          />

        </group>
      ))}

      {/* ANTENNA */}

      <mesh position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.45, 8]} />

        <meshStandardMaterial color="#c4d7ef" />
      </mesh>

      <pointLight
        position={[0, 1, 0]}
        color="#ffcf58"
        intensity={1.5}
        distance={2}
      />

    </group>
  );
}

/* MINING DRONE */

function Drone({ position, speed = 1, color = "#22dfff" }) {
  const drone = useRef();

  useFrame((state) => {
    if (!drone.current) return;

    const t = state.clock.elapsedTime * speed;

    drone.current.position.x =
      position[0] + Math.sin(t) * 0.35;

    drone.current.position.y =
      position[1] + Math.cos(t * 1.3) * 0.18;

    drone.current.rotation.z = Math.sin(t) * 0.12;
    drone.current.rotation.y = Math.sin(t) * 0.4;
  });

  return (
    <group ref={drone} position={position}>

      {/* BODY */}

      <mesh>
        <boxGeometry args={[0.42, 0.18, 0.3]} />

        <meshStandardMaterial
          color="#9db8d8"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>

      {/* FRONT GLASS */}

      <mesh position={[0, 0, 0.17]}>
        <sphereGeometry args={[0.095, 20, 20]} />

        <meshBasicMaterial color={color} />
      </mesh>

      {/* SIDE ENGINES */}

      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.3, 0, 0]}>

          <mesh>
            <cylinderGeometry args={[0.08, 0.08, 0.13, 16]} />

            <meshStandardMaterial
              color="#506b9b"
              metalness={0.9}
            />
          </mesh>

          <mesh position={[0, -0.13, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />

            <meshBasicMaterial color={color} />
          </mesh>

        </group>
      ))}

      <pointLight
        color={color}
        intensity={1.5}
        distance={2}
      />

    </group>
  );
}

/* ENERGY CRYSTALS */

function Crystal({ position, color, size = 1 }) {
  const crystal = useRef();

  useFrame((state) => {
    if (!crystal.current) return;

    crystal.current.rotation.y =
      state.clock.elapsedTime * 0.55;

    crystal.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * 1.6) * 0.08;
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.3}
      floatIntensity={0.4}
    >

      <group ref={crystal} position={position} scale={size}>

        <mesh>
          <octahedronGeometry args={[0.3, 0]} />

          <meshPhysicalMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.8}
            metalness={0.4}
            roughness={0.12}
            transmission={0.25}
            thickness={0.5}
          />
        </mesh>

        <mesh scale={1.35}>
          <octahedronGeometry args={[0.3, 0]} />

          <meshBasicMaterial
            color={color}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>

        <pointLight
          color={color}
          intensity={1.2}
          distance={2}
        />

      </group>

    </Float>
  );
}

/* SMALL SPACE SHIPS */

function Ship({ position, speed = 1 }) {
  const ship = useRef();

  useFrame((state) => {
    if (!ship.current) return;

    const t = state.clock.elapsedTime * speed;

    ship.current.position.x =
      position[0] + Math.sin(t) * 0.45;

    ship.current.position.y =
      position[1] + Math.cos(t * 0.8) * 0.15;

    ship.current.rotation.z = Math.sin(t) * 0.08;
  });

  return (
    <group ref={ship} position={position}>

      <mesh rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.14, 0.55, 6]} />

        <meshStandardMaterial
          color="#a8bad6"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0.1]}>
        <sphereGeometry args={[0.075, 16, 16]} />

        <meshBasicMaterial color="#19dfff" />
      </mesh>

      <pointLight
        color="#1aaaff"
        intensity={1}
        distance={1.5}
      />

    </group>
  );
}

/* MAIN SCENE */

function Scene() {
  return (
    <>

      <color
        attach="background"
        args={["#020611"]}
      />

      <fog
        attach="fog"
        args={["#020611", 9, 22]}
      />

      <ambientLight intensity={0.45} />

      <directionalLight
        position={[5, 6, 5]}
        intensity={2.5}
        color="#9bcaff"
      />

      <pointLight
        position={[-5, 3, 2]}
        intensity={4}
        color="#703bff"
      />

      <pointLight
        position={[4, -3, 4]}
        intensity={3}
        color="#00bfff"
      />

      {/* STARS */}

      <Stars
        radius={90}
        depth={60}
        count={2400}
        factor={3}
        saturation={0.8}
        fade
        speed={0.4}
      />

      {/* NEBULA PARTICLES */}

      <Sparkles
        count={140}
        scale={[12, 8, 8]}
        size={2}
        speed={0.25}
        color="#3d9dff"
        opacity={0.7}
      />

      <Sparkles
        count={60}
        scale={[10, 6, 7]}
        size={3}
        speed={0.2}
        color="#a45bff"
      />

      {/* PLANET */}

      <Planet />

      {/* STATION */}

      <Station />

      {/* DRONES */}

      <Drone
        position={[-2.5, 1.2, 0.5]}
        speed={0.8}
        color="#20eaff"
      />

      <Drone
        position={[2.6, 1.45, -0.5]}
        speed={1.1}
        color="#a66aff"
      />

      <Drone
        position={[-1.8, -1.5, 1.2]}
        speed={0.7}
        color="#ffd45c"
      />

      {/* CRYSTALS */}

      <Crystal
        position={[-2.2, -0.15, 1]}
        color="#00eaff"
        size={1.2}
      />

      <Crystal
        position={[2.35, -0.25, 0.8]}
        color="#a65aff"
        size={0.85}
      />

      <Crystal
        position={[-1.5, -1.8, 1.1]}
        color="#ffd45c"
        size={0.7}
      />

      {/* SPACE SHIPS */}

      <Ship
        position={[3.1, 2.1, -1]}
        speed={0.65}
      />

      <Ship
        position={[-3.2, -0.7, -1.5]}
        speed={0.8}
      />

      <Environment preset="night" />

    </>
  );
}

/* CANVAS */

export default function SpaceScene() {
  return (
    <div className="space-scene">

      <Canvas
        camera={{
          position: [0, 0.35, 8.2],
          fov: 43
        }}

        dpr={[1, 1.5]}

        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance"
        }}

      >

        <Scene />

      </Canvas>

    </div>
  );
}
