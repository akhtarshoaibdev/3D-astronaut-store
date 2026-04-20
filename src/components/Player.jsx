import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useEffect } from "react";

export default function Player() {
  const { camera } = useThree();
  const keys = useRef({});

  useEffect(() => {
    const down = (e) => (keys.current[e.code] = true);
    const up = (e) => (keys.current[e.code] = false);

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useFrame(() => {
    const speed = 0.1;

    if (keys.current["KeyW"]) camera.position.z -= speed;
    if (keys.current["KeyS"]) camera.position.z += speed;
    if (keys.current["KeyA"]) camera.position.x -= speed;
    if (keys.current["KeyD"]) camera.position.x += speed;
  });

  return null;
}