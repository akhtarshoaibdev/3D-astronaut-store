import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import StoreRoom from "./StoreRoom";

const Scene = () => {
  return (
    <Canvas shadows camera={{ position: [0, 3, 8], fov: 50 }}>
      
      {/* 🌍 HDR REALISTIC ENVIRONMENT */}
      <Environment preset="city" />

      {/* 💡 LIGHTING */}
      <ambientLight intensity={0.3} />

      <directionalLight
        position={[5, 10, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* 🏬 STORE ROOM */}
      <StoreRoom />

      {/* 🎮 CAMERA CONTROL */}
      <OrbitControls enableDamping />
    </Canvas>
  );
};

export default Scene;