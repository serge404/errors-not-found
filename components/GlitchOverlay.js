import { Canvas } from '@react-three/fiber';
import { EffectComposer, Glitch } from '@react-three/postprocessing';
import { BlendFunction, GlitchMode } from 'postprocessing';
import { MeshReflectorMaterial } from '@react-three/drei';

function DummyPlane() {
  return (
    <mesh>
      <planeGeometry args={[10, 10]} />
      <meshBasicMaterial color="white" transparent opacity={0} />
    </mesh>
  );
}

export default function GlitchOverlay() {
  return (
    <Canvas
      orthographic
      camera={{ zoom: 100, position: [0, 0, 100] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <DummyPlane />
      <EffectComposer>
        <Glitch
          delay={[0.1, 0.4]}
          duration={[0.6, 1.4]}
          strength={[0.7, 1.3]}
          mode={GlitchMode.SPORADIC}
          active
          ratio={1}
          blendFunction={BlendFunction.SCREEN}
        />
      </EffectComposer>
    </Canvas>
  );
}
