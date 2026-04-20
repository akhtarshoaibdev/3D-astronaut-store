import { useGLTF } from "@react-three/drei";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";

export default function Product({ position, name, price, onClick }) {
  const { scene } = useGLTF("/models/Astronaut.glb");
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (ref.current) {
      ref.current.scale.setScalar(hovered ? 2.4 : 2);
      ref.current.rotation.y += 0.01; // 🔥 auto rotate
    }
  });

  return (
    <primitive
      ref={ref}
      object={scene.clone()}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onClick({ name, price }, position);
      }}
    />
  );
}