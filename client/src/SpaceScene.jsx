import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Stars,
  Float,
  OrbitControls,
  Sparkles
} from "@react-three/drei";

import * as THREE from "three";

function Planet() {
  const planetRef = useRef();
  const atmosphereRef = useRef();

  useFrame((state, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.12;
    }

    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y -= delta * 0.04;
    }
  });

  return (
    <group>

      {/* PLANET */}

      <mesh
        ref={planetRef}
        position={[0, -0.1, 0]}
      >

        <sphereGeometry args={[1.55, 96, 96]} />

        <meshStandardMaterial
          color="#163f79"
          roughness={0.85}
          metalness={0.2}
        />

      </mesh>

      {/* ATMOSPHERE */}

      <mesh
        ref={atmosphereRef}
        scale={1.08}
      >

        <sphereGeometry args={[1.55, 64, 64]} />

        <meshBasicMaterial
          color="#278cff"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
        />

      </mesh>

      {/* PLANET RING */}

      <mesh
        rotation={[Math.PI / 2.4, 0.2, 0]}
      >

        <torusGeometry
          args={[2.05, 0.035, 16, 120]}
        />

        <meshBasicMaterial
          color="#28dfff"
        />

      </mesh>

      <mesh
        rotation={[Math.PI / 2.4, 0.2, 0]}
      >

        <torusGeometry
          args={[2.2, 0.012, 8, 120]}
        />

        <meshBasicMaterial
          color="#9d55ff"
        />

      </mesh>

    </group>
  );
}

function Crystal({ position, color, scale = 1 }) {
  const crystalRef = useRef();

  useFrame((state) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.y =
        state.clock.elapsedTime * 0.7;

      crystalRef.current.position.y =
        position[1] +
        Math.sin(state.clock.elapsedTime * 1.5) * 0.08;
    }
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.4}
      floatIntensity={0.5}
    >

      <mesh
        ref={crystalRef}
        position={position}
        scale={scale}
      >

        <octahedronGeometry args={[0.28, 0]} />

        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2}
          metalness={0.8}
          roughness={0.15}
        />

      </mesh>

    </Float>
  );
}

function Drone({ position, speed = 1 }) {
  const droneRef = useRef();

  useFrame((state) => {
    if (!droneRef.current) return;

    droneRef.current.position.x =
      position[0] +
      Math.sin(state.clock.elapsedTime * speed) * 0.25;

    droneRef.current.position.y =
      position[1] +
      Math.cos(state.clock.elapsedTime * speed) * 0.15;

    droneRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * speed) * 0.5;
  });

  return (
    <group
      ref={droneRef}
      position={position}
    >

      <mesh>

        <boxGeometry args={[0.34, 0.18, 0.3]} />

        <meshStandardMaterial
          color="#9aafff"
          metalness={0.9}
          roughness={0.2}
          emissive="#244cff"
          emissiveIntensity={0.5}
        />

      </mesh>

      <mesh position={[0, 0, 0.19]}>

        <sphereGeometry args={[0.07, 16, 16]} />

        <meshBasicMaterial
          color="#00eaff"
        />

      </mesh>

      {[ -1, 1 ].map(side => (

        <mesh
          key={side}
          position={[side * 0.28, 0, 0]}
        >

          <boxGeometry args={[0.18, 0.035, 0.12]} />

          <meshBasicMaterial
            color="#8c5cff"
          />

        </mesh>

      ))}

      <pointLight
        color="#00d9ff"
        intensity={2}
        distance={1.5}
      />

    </group>
  );
}

function SpaceStation() {
  const stationRef = useRef();

  useFrame((state) => {
    if (stationRef.current) {
      stationRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
    }
  });

  return (
    <group
      ref={stationRef}
      position={[2.8, 1.3, -0.8]}
    >

      <mesh>

        <cylinderGeometry
          args={[0.35, 0.35, 0.45, 12]}
        />

        <meshStandardMaterial
          color="#6c83ad"
          metalness={0.9}
          roughness={0.3}
        />

      </mesh>

      <mesh rotation={[0, 0, Math.PI / 2]}>

        <torusGeometry
          args={[0.62, 0.06, 12, 64]}
        />

        <meshBasicMaterial
          color="#27dfff"
        />

      </mesh>

      <mesh position={[0.6, 0, 0]}>

        <boxGeometry args={[0.8, 0.06, 0.3]} />

        <meshStandardMaterial
          color="#647ca9"
          metalness={0.8}
        />

      </mesh>

      <mesh position={[-0.6, 0, 0]}>

        <boxGeometry args={[0.8, 0.06, 0.3]} />

        <meshStandardMaterial
          color="#647ca9"
          metalness={0.8}
        />

      </mesh>

      <pointLight
        color="#00dfff"
        intensity={3}
        distance={3}
      />

    </group>
  );
}

function Scene() {
  return (
    <>

      <color
        attach="background"
        args={["#030719"]}
      />

      <fog
        attach="fog"
        args={["#030719", 8, 18]}
      />

      <ambientLight intensity={0.55} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={2}
        color="#80baff"
      />

      <pointLight
        position={[-4, 2, 2]}
        intensity={3}
        color="#6c42ff"
      />

      <pointLight
        position={[2, -3, 3]}
        intensity={2}
        color="#00dfff"
      />

      <Stars
        radius={70}
        depth={40}
        count={1800}
        factor={3}
        saturation={0.8}
        fade
        speed={0.5}
      />

      <Sparkles
        count={80}
        scale={9}
        size={2}
        speed={0.4}
        color="#36dfff"
      />

      <Planet />

      <Crystal
        position={[-2.3, 0.3, 0.5]}
        color="#00eaff"
        scale={1.2}
      />

      <Crystal
        position={[2.2, -0.7, 0.4]}
        color="#a65aff"
        scale={0.8}
      />

      <Crystal
        position={[-1.8, -1.3, 0.8]}
        color="#ffd45c"
        scale={0.7}
      />

      <Drone
        position={[2.5, 0.8, 1]}
        speed={1}
      />

      <Drone
        position={[-2.6, 1.5, -0.5]}
        speed={0.7}
      />

      <SpaceStation />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2.5}
        maxPolarAngle={Math.PI / 1.8}
        autoRotate
        autoRotateSpeed={0.25}
      />

    </>
  );
}

export default function SpaceScene() {
  return (
    <div className="space-scene">

      <Canvas
        camera={{
          position: [0, 0.5, 7],
          fov: 45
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
