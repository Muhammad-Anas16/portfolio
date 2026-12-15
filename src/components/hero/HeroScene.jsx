// // import { Suspense, useEffect, useRef } from "react";

// // import { Canvas, useFrame } from "@react-three/fiber";

// // import {
// //   ContactShadows,
// //   Float,
// //   Html,
// //   useAnimations,
// //   useGLTF,
// // } from "@react-three/drei";

// // // ==========================================
// // // 1. EASY CONFIGURATION
// // // ==========================================

// // const CONFIG = {
// //   model: {
// //     path: "/model/desktop-pc.glb",

// //     // Complete desk setup ko fit karne ke liye
// //     scale: 1,

// //     position: [0, -0.4, 0],

// //     // Front-facing view
// //     rotation: [0, -1.9, 0],
// //   },

// //   camera: {
// //     // Camera ko peeche move kiya hai
// //     position: [0, 1.9, 20],
// //     fov: 42,
// //   },

// //   animation: {
// //     enabled: true,
// //     name: null,
// //     speed: 1,
// //     float: true,
// //     autoRotate: false,
// //   },

// //   shadows: true,
// // };

// // // ==========================================
// // // 2. MODEL COMPONENT
// // // ==========================================

// // function DesktopModel() {
// //   const groupRef = useRef(null);

// //   const { scene, animations } = useGLTF(CONFIG.model.path);

// //   const { actions, names } = useAnimations(
// //     animations,
// //     groupRef
// //   );

// //   // Play GLB animation automatically
// //   useEffect(() => {
// //     if (!CONFIG.animation.enabled) return;

// //     const animationToPlay =
// //       CONFIG.animation.name || names[0];

// //     if (!animationToPlay) return;

// //     const action = actions[animationToPlay];

// //     if (!action) return;

// //     action.reset();
// //     action.setEffectiveTimeScale(CONFIG.animation.speed);
// //     action.fadeIn(0.5);
// //     action.play();

// //     return () => {
// //       action.fadeOut(0.3);
// //     };
// //   }, [actions, names]);

// //   // Optional rotation
// //   useFrame((_, delta) => {
// //     if (
// //       CONFIG.animation.autoRotate &&
// //       groupRef.current
// //     ) {
// //       groupRef.current.rotation.y += delta * 0.2;
// //     }
// //   });

// //   return (
// //     <group
// //       ref={groupRef}
// //       position={CONFIG.model.position}
// //       rotation={CONFIG.model.rotation}
// //       scale={CONFIG.model.scale}
// //     >
// //       {CONFIG.animation.float ? (
// //         <Float
// //           speed={1.2}
// //           rotationIntensity={0.05}
// //           floatIntensity={0.1}
// //         >
// //           <primitive object={scene} />
// //         </Float>
// //       ) : (
// //         <primitive object={scene} />
// //       )}
// //     </group>
// //   );
// // }

// // // ==========================================
// // // 3. LOADING COMPONENT
// // // ==========================================

// // function Loader() {
// //   return (
// //     <Html center>
// //       <div className="whitespace-nowrap rounded-xl border border-white/10 bg-black/80 px-5 py-3 text-sm text-white backdrop-blur-xl">
// //         Loading 3D Model...
// //       </div>
// //     </Html>
// //   );
// // }

// // // ==========================================
// // // 4. MAIN HERO SCENE
// // // ==========================================

// // export default function HeroScene() {
// //   return (
// //     <div className="h-full w-full">
// //       <Canvas
// //         camera={{
// //           position: CONFIG.camera.position,
// //           fov: CONFIG.camera.fov,
// //           near: 0.1,
// //           far: 1000,
// //         }}
// //         dpr={[1, 1.5]}
// //         gl={{
// //           antialias: true,
// //           alpha: true,
// //           powerPreference: "high-performance",
// //         }}
// //       >
// //         <Suspense fallback={<Loader />}>
// //           {/* Lighting */}
// //           <ambientLight intensity={1.8} />

// //           <directionalLight
// //             position={[5, 10, 8]}
// //             intensity={2.5}
// //           />

// //           <pointLight
// //             position={[-4, 3, -3]}
// //             intensity={2}
// //             color="#6366f1"
// //           />

// //           <pointLight
// //             position={[4, 2, 3]}
// //             intensity={1.5}
// //             color="#38bdf8"
// //           />

// //           {/* Complete Desktop Setup */}
// //           <DesktopModel />

// //           {/* Ground Shadows */}
// //           {CONFIG.shadows && (
// //             <ContactShadows
// //               position={[0, -1.8, 0]}
// //               opacity={0.3}
// //               scale={15}
// //               blur={3}
// //               far={8}
// //             />
// //           )}
// //         </Suspense>
// //       </Canvas>
// //     </div>
// //   );
// // }

// // // ==========================================
// // // 5. PRELOAD MODEL
// // // ==========================================

// // useGLTF.preload(CONFIG.model.path);

// import { Suspense, useEffect, useRef } from "react";

// import { Canvas, useFrame } from "@react-three/fiber";

// import {
//   ContactShadows,
//   Float,
//   Html,
//   OrbitControls,
//   useAnimations,
//   useGLTF,
// } from "@react-three/drei";

// // ==========================================
// // 1. EASY CONFIGURATION
// // ==========================================

// const CONFIG = {
//   model: {
//     path: "/model/desktop-pc.glb",

//     // Complete desk setup ko fit karne ke liye
//     scale: 1,

//     position: [0, -0.4, 0],

//     // Front-facing view
//     rotation: [0, -1.9, 0],
//   },

//   camera: {
//     position: [0, 1.9, 20],
//     fov: 42,
//   },

//   animation: {
//     enabled: true,
//     name: null,
//     speed: 1,
//     float: true,
//     autoRotate: false,
//   },

//   // Mouse Controls
//   controls: {
//     enabled: true,
//     enableRotate: true,
//     enableZoom: false,
//     enablePan: false,
//     rotateSpeed: 0.7,
//     enableDamping: true,
//     dampingFactor: 0.08,
//     minPolarAngle: 0.7,
//     maxPolarAngle: 2.1,
//   },

//   shadows: true,
// };

// // ==========================================
// // 2. MODEL COMPONENT
// // ==========================================

// function DesktopModel() {
//   const groupRef = useRef(null);

//   const { scene, animations } = useGLTF(CONFIG.model.path);

//   const { actions, names } = useAnimations(animations, groupRef);

//   // Play GLB animation automatically
//   useEffect(() => {
//     if (!CONFIG.animation.enabled) return;

//     const animationToPlay = CONFIG.animation.name || names[0];

//     if (!animationToPlay) return;

//     const action = actions[animationToPlay];

//     if (!action) return;

//     action.reset();
//     action.setEffectiveTimeScale(CONFIG.animation.speed);
//     action.fadeIn(0.5);
//     action.play();

//     return () => {
//       action.fadeOut(0.3);
//     };
//   }, [actions, names]);

//   // Optional rotation
//   useFrame((_, delta) => {
//     if (CONFIG.animation.autoRotate && groupRef.current) {
//       groupRef.current.rotation.y += delta * 0.2;
//     }
//   });

//   return (
//     <group
//       ref={groupRef}
//       position={CONFIG.model.position}
//       rotation={CONFIG.model.rotation}
//       scale={CONFIG.model.scale}
//     >
//       {CONFIG.animation.float ? (
//         <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.1}>
//           <primitive object={scene} />
//         </Float>
//       ) : (
//         <primitive object={scene} />
//       )}
//     </group>
//   );
// }

// // ==========================================
// // 3. LOADING COMPONENT
// // ==========================================

// function Loader() {
//   return (
//     <Html center>
//       <div className="whitespace-nowrap rounded-xl border border-white/10 bg-black/80 px-5 py-3 text-sm text-white backdrop-blur-xl">
//         Loading 3D Model...
//       </div>
//     </Html>
//   );
// }

// // ==========================================
// // 4. MAIN HERO SCENE
// // ==========================================

// export default function HeroScene() {
//   return (
//     <div className="h-full w-full">
//       <Canvas
//         camera={{
//           position: CONFIG.camera.position,
//           fov: CONFIG.camera.fov,
//           near: 0.1,
//           far: 1000,
//         }}
//         dpr={[1, 1.5]}
//         gl={{
//           antialias: true,
//           alpha: true,
//           powerPreference: "high-performance",
//         }}
//       >
//         <Suspense fallback={<Loader />}>
//           {/* Lighting */}
//           <ambientLight intensity={1.8} />

//           <directionalLight position={[5, 10, 8]} intensity={2.5} />

//           <pointLight position={[-4, 3, -3]} intensity={2} color="#6366f1" />

//           <pointLight position={[4, 2, 3]} intensity={1.5} color="#38bdf8" />

//           {/* Complete Desktop Setup */}
//           <DesktopModel />

//           {/* Ground Shadows */}
//           {CONFIG.shadows && (
//             <ContactShadows
//               position={[0, -1.8, 0]}
//               opacity={0.3}
//               scale={15}
//               blur={3}
//               far={8}
//             />
//           )}
//         </Suspense>

//         {/* Mouse / Touch Rotation Controls */}
//         {CONFIG.controls.enabled && (
//           <OrbitControls
//             target={[0, -0.4, 0]}
//             enableRotate={CONFIG.controls.enableRotate}
//             enableZoom={CONFIG.controls.enableZoom}
//             enablePan={CONFIG.controls.enablePan}
//             rotateSpeed={CONFIG.controls.rotateSpeed}
//             enableDamping={CONFIG.controls.enableDamping}
//             dampingFactor={CONFIG.controls.dampingFactor}
//             minPolarAngle={CONFIG.controls.minPolarAngle}
//             maxPolarAngle={CONFIG.controls.maxPolarAngle}
//           />
//         )}
//       </Canvas>
//     </div>
//   );
// }

// // ==========================================
// // 5. PRELOAD MODEL
// // ==========================================

// useGLTF.preload(CONFIG.model.path);


import { Suspense, useEffect, useRef } from "react";

import { Canvas, useFrame } from "@react-three/fiber";

import {
  ContactShadows,
  Float,
  Html,
  OrbitControls,
  useAnimations,
  useGLTF,
} from "@react-three/drei";

// ==========================================
// 1. EASY CONFIGURATION
// ==========================================

const CONFIG = {
  model: {
    path: "/model/desktop-pc.glb",
    scale: 1,
    position: [0, -0.4, 0],
    rotation: [0, -1.9, 0],
  },

  camera: {
    position: [0, 1.9, 20],
    fov: 42,
  },

  animation: {
    enabled: true,
    name: null,
    speed: 1,
    float: true,
    autoRotate: false,
  },

  // Mouse Controls
  controls: {
    enabled: true,
    enableRotate: true,
    enableZoom: false,
    enablePan: false,
    rotateSpeed: 0.7,
    enableDamping: true,
    dampingFactor: 0.08,
    minPolarAngle: 0.7,
    maxPolarAngle: 2.1,
  },

  shadows: true,
};

// ==========================================
// 2. DESKTOP MODEL COMPONENT
// ==========================================

function DesktopModel() {
  const groupRef = useRef(null);

  // Load 3D Model
  const { scene, animations } = useGLTF(CONFIG.model.path);

  // Load Model Animations
  const { actions, names } = useAnimations(animations, groupRef);

  // Play GLB Animation Automatically
  useEffect(() => {
    if (!CONFIG.animation.enabled) return;

    const animationToPlay = CONFIG.animation.name || names[0];

    if (!animationToPlay) return;

    const action = actions[animationToPlay];

    if (!action) return;

    action.reset();
    action.setEffectiveTimeScale(CONFIG.animation.speed);
    action.fadeIn(0.5);
    action.play();

    return () => {
      action.fadeOut(0.3);
    };
  }, [actions, names]);

  // Optional Automatic Rotation
  useFrame((_, delta) => {
    if (CONFIG.animation.autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group
      ref={groupRef}
      position={CONFIG.model.position}
      rotation={CONFIG.model.rotation}
      scale={CONFIG.model.scale}
    >
      {CONFIG.animation.float ? (
        <Float
          speed={1.2}
          rotationIntensity={0.05}
          floatIntensity={0.1}
        >
          <primitive object={scene} />
        </Float>
      ) : (
        <primitive object={scene} />
      )}
    </group>
  );
}

// ==========================================
// 3. LOADING COMPONENT
// ==========================================

function Loader() {
  return (
    <Html center>
      <div className="whitespace-nowrap rounded-xl border border-white/10 bg-black/80 px-5 py-3 text-sm text-white backdrop-blur-xl">
        Loading 3D Model...
      </div>
    </Html>
  );
}

// ==========================================
// 4. MAIN HERO SCENE
// ==========================================

export default function HeroScene() {
  return (
    <div className="h-full w-full">

      {/* 3D Canvas */}

      <Canvas
        camera={{
          position: CONFIG.camera.position,
          fov: CONFIG.camera.fov,
          near: 0.1,
          far: 1000,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >

        <Suspense fallback={<Loader />}>

          {/* ==================================
              LIGHTING
          ================================== */}

          <ambientLight intensity={1.8} />

          <directionalLight
            position={[5, 10, 8]}
            intensity={2.5}
          />

          <pointLight
            position={[-4, 3, -3]}
            intensity={2}
            color="#6366f1"
          />

          <pointLight
            position={[4, 2, 3]}
            intensity={1.5}
            color="#38bdf8"
          />

          {/* ==================================
              COMPLETE DESKTOP SETUP
          ================================== */}

          <DesktopModel />

          {/* ==================================
              GROUND SHADOWS
          ================================== */}

          {CONFIG.shadows && (
            <ContactShadows
              position={[0, -1.8, 0]}
              opacity={0.3}
              scale={15}
              blur={3}
              far={8}
            />
          )}

        </Suspense>

        {/* ==================================
            MOUSE / TOUCH ROTATION CONTROLS
        ================================== */}

        {CONFIG.controls.enabled && (
          <OrbitControls
            target={[0, -0.4, 0]}
            enableRotate={CONFIG.controls.enableRotate}
            enableZoom={CONFIG.controls.enableZoom}
            enablePan={CONFIG.controls.enablePan}
            rotateSpeed={CONFIG.controls.rotateSpeed}
            enableDamping={CONFIG.controls.enableDamping}
            dampingFactor={CONFIG.controls.dampingFactor}
            minPolarAngle={CONFIG.controls.minPolarAngle}
            maxPolarAngle={CONFIG.controls.maxPolarAngle}
          />
        )}

      </Canvas>
    </div>
  );
}

// ==========================================
// 5. PRELOAD 3D MODEL
// ==========================================

useGLTF.preload(CONFIG.model.path);