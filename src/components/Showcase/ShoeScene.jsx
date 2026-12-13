import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, ContactShadows, Float, OrbitControls, Resize, useGLTF } from "@react-three/drei";

const Shoe = () => {
  const { scene } = useGLTF("/models/shoe.glb");              // loads the 3D file
  return <Resize scale={3.4}><Center><primitive object={scene} /></Center></Resize>;
};

const ShoeScene = () => (
  <Canvas camera={{ position: [0, 1.2, 5], fov: 40 }} dpr={[1, 2]}>
    <ambientLight intensity={1.2} />
    <directionalLight position={[4, 6, 3]} intensity={2.4} />
    <directionalLight position={[-5, 2, -3]} intensity={1.2} color="#ffbe46" />
    <Suspense fallback={null}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}><Shoe /></Float>
      <ContactShadows position={[0, -1.3, 0]} opacity={0.55} blur={2.4} scale={8} />
    </Suspense>
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2.2} />
  </Canvas>
);
export default ShoeScene;