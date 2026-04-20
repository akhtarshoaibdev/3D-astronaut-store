import React from "react";
import { useGLTF } from "@react-three/drei";

const Astronaut = ({ position }) => {
  const { scene } = useGLTF("/models/Astronaut.glb");
  return <primitive object={scene} scale={2} position={position} />;
};

const StoreRoom = () => {
  return (
    <>
      {/* 🧱 FLOOR (GLOSSY SHOWROOM) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshPhysicalMaterial
          color="#0a0a0a"
          metalness={1}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* 🧱 BACK WALL */}
      <mesh position={[0, 3, -10]}>
        <planeGeometry args={[20, 10]} />
        <meshPhysicalMaterial
          color="#1a1a1a"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* 🧱 LEFT WALL */}
      <mesh position={[-10, 3, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshPhysicalMaterial
          color="#111"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* 🧱 RIGHT WALL */}
      <mesh position={[10, 3, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshPhysicalMaterial
          color="#111"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* 🧱 CEILING */}
      <mesh position={[0, 8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshPhysicalMaterial
          color="#050505"
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>

      {/* 🔴 GLOW PLATFORM */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[5, 0.5, 3]} />
        <meshStandardMaterial
          color="red"
          emissive="red"
          emissiveIntensity={3}
        />
      </mesh>

      {/* 💡 SIDE LIGHT PANELS */}
      <mesh position={[-9.8, 4, 0]}>
        <boxGeometry args={[0.2, 3, 12]} />
        <meshStandardMaterial emissive="#00ffff" emissiveIntensity={4} />
      </mesh>

      <mesh position={[9.8, 4, 0]}>
        <boxGeometry args={[0.2, 3, 12]} />
        <meshStandardMaterial emissive="#00ffff" emissiveIntensity={4} />
      </mesh>

      {/* 💡 TOP LIGHT GRID */}
      <mesh position={[0, 7.8, 0]}>
        <boxGeometry args={[12, 0.2, 12]} />
        <meshStandardMaterial emissive="white" emissiveIntensity={3} />
      </mesh>

      {/* 👨‍🚀 ASTRONAUTS */}
      <Astronaut position={[-1.5, 0.5, 0]} />
      <Astronaut position={[1.5, 0.5, 0]} />

      {/* 🛒 CLEAN MODERN SHELVES */}
      <mesh position={[-7, 1, 0]}>
        <boxGeometry args={[1, 2, 6]} />
        <meshPhysicalMaterial color="#0f0f0f" metalness={1} roughness={0.2} />
      </mesh>

      <mesh position={[7, 1, 0]}>
        <boxGeometry args={[1, 2, 6]} />
        <meshPhysicalMaterial color="#0f0f0f" metalness={1} roughness={0.2} />
      </mesh>

      {/* PRODUCTS (PREMIUM LOOK) */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[-7, 0.5 + i * 0.6, -2]}>
          <boxGeometry args={[0.6, 0.4, 0.6]} />
          <meshPhysicalMaterial
            color="#888"
            metalness={1}
            roughness={0.2}
            clearcoat={1}
          />
        </mesh>
      ))}

      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[7, 0.5 + i * 0.6, 2]}>
          <boxGeometry args={[0.6, 0.4, 0.6]} />
          <meshPhysicalMaterial
            color="#aaa"
            metalness={1}
            roughness={0.2}
            clearcoat={1}
          />
        </mesh>
      ))}
    </>
  );
};

export default StoreRoom;