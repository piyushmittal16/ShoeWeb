import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useState } from "react";

function Shoe({ color }) {
  const { scene, materials } = useGLTF("/models/shoe.glb");
  materials.Blue_Vans_Shoe.color.set(color);
  return <primitive object={scene} scale={0.7} />;
}

export default function ShoeCanvas() {
  const [color, setColor] = useState("#000000");

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 3D MODEL AREA */}
      <div style={{ flex: 1 }}>
        <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
          <ambientLight intensity={1} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} />
          <Shoe color={color} />
          <OrbitControls enablePan={false} minDistance={4} maxDistance={7} />
        </Canvas>
      </div>

      {/* 🎨 COLOR PICKER BELOW */}
      <div
        style={{
          padding: "16px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          background: "#fff",
        }}
      >
        <span style={{ fontWeight: "600" }}>Choose Color:</span>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
      </div>
    </div>
  );
}
