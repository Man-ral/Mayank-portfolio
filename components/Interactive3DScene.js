'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';
import { useOpeningActive } from './OpeningExperience';

function terrainGeometry() {
  const geometry = new THREE.BufferGeometry();
  const segments = 56;
  const rings = 28;
  const positions = [];
  const indices = [];
  for (let ring = 0; ring <= rings; ring += 1) {
    const t = ring / rings;
    const radius = (1 - t) * 1.12 + 0.018;
    for (let segment = 0; segment <= segments; segment += 1) {
      const angle = (segment / segments) * Math.PI * 2;
      const ridges = Math.sin(angle * 3 + 0.4) * .07 + Math.sin(angle * 7 - .2) * .026;
      const leeSlope = Math.exp(-Math.pow((angle - 4.9) / .5, 2)) * .18;
      const peak = ring === rings ? .12 * Math.sin(angle * 3 + .4) : 0;
      positions.push(Math.cos(angle) * (radius + ridges), t * 1.62 - .48 + peak - leeSlope * t, Math.sin(angle) * (radius + ridges));
    }
  }
  for (let ring = 0; ring < rings; ring += 1) {
    for (let segment = 0; segment < segments; segment += 1) {
      const a = ring * (segments + 1) + segment;
      const b = a + segments + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function OrbitRing({ radius, color, tilt = 0, speed = .12 }) {
  const ref = useRef();
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z += delta * speed; });
  return <mesh ref={ref} rotation={[Math.PI / 2 + tilt, 0, 0]}>
    <torusGeometry args={[radius, .009, 6, 96]} />
    <meshBasicMaterial color={color} transparent opacity={.72} />
  </mesh>;
}

function IdentityScene({ motionEnabled }) {
  const coreRef = useRef();
  useFrame((_, delta) => {
    if (!coreRef.current || !motionEnabled) return;
    coreRef.current.rotation.y += delta * .055;
    coreRef.current.rotation.x += delta * .012;
  });

  return <>
    <group ref={coreRef}>
      <mesh castShadow>
        <icosahedronGeometry args={[.55, 2]} />
        <meshStandardMaterial color="#101a29" metalness={.8} roughness={.24} emissive="#0e4e9b" emissiveIntensity={.45} wireframe />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[.46, 1]} />
        <meshPhysicalMaterial color="#0c1725" metalness={.72} roughness={.28} clearcoat={.9} emissive="#0b2852" emissiveIntensity={.25} />
      </mesh>
    </group>
    <OrbitRing radius={.91} color="#57aaff" speed={motionEnabled ? .09 : 0} />
    <OrbitRing radius={1.12} color="#256ed0" tilt={.57} speed={motionEnabled ? -.06 : 0} />
    <OrbitRing radius={1.32} color="#83c3ff" tilt={-.68} speed={motionEnabled ? .045 : 0} />
    {[[1.14,.3,.05],[-.92,.64,.28],[.24,-.94,-.3],[.7,.3,.93],[-.2,.05,-1.06]].map((p, i) => <mesh key={i} position={p}>
      <sphereGeometry args={[i === 0 ? .075 : .045, 16, 12]} />
      <meshStandardMaterial color="#b6dcff" emissive="#368fff" emissiveIntensity={2.1} />
    </mesh>)}
    <pointLight position={[1.4, .8, 1.8]} color="#348cff" intensity={15} distance={4} />
  </>;
}

function Terrain({ scale = 1, position = [0, 0, 0], color = '#263c57' }) {
  const geometry = useMemo(terrainGeometry, []);
  return <mesh geometry={geometry} position={position} scale={scale} castShadow receiveShadow>
    <meshStandardMaterial color={color} roughness={.92} metalness={.05} flatShading />
  </mesh>;
}

function Pine({ position, scale = 1 }) {
  return <group position={position} scale={scale}>
    <mesh position={[0, .11, 0]} castShadow><cylinderGeometry args={[.025, .04, .24, 6]} /><meshStandardMaterial color="#18283b" /></mesh>
    <mesh position={[0, .32, 0]} castShadow><coneGeometry args={[.13, .34, 7]} /><meshStandardMaterial color="#1e4162" roughness={.9} /></mesh>
    <mesh position={[0, .47, 0]} castShadow><coneGeometry args={[.085, .27, 7]} /><meshStandardMaterial color="#24527b" roughness={.9} /></mesh>
  </group>;
}

function Rock({ offset, size = .1, motionEnabled }) {
  const ref = useRef();
  const start = useMemo(() => new THREE.Vector3(-.46 + offset * .17, .73 - offset * .16, .67), [offset]);
  useFrame(({ clock }) => {
    if (!ref.current || !motionEnabled) return;
    const t = (clock.elapsedTime * .12 + offset * .18) % 1;
    ref.current.position.set(start.x + t * .92, start.y - t * .94 + Math.sin(t * Math.PI) * .12, start.z + Math.sin(t * Math.PI * 3) * .05);
    ref.current.rotation.set(t * 4, t * 5, t * 3);
  });
  return <mesh ref={ref} position={start} scale={size} castShadow>
    <dodecahedronGeometry args={[1, 0]} />
    <meshStandardMaterial color="#71869d" roughness={.88} flatShading />
  </mesh>;
}

function RiskPoint({ position, scale = .045, motionEnabled = true }) {
  const ref = useRef();
  useFrame(({ clock }) => { if (ref.current && motionEnabled) ref.current.material.opacity = .5 + Math.sin(clock.elapsedTime * 2.1 + position[0] * 5) * .22; });
  return <mesh ref={ref} position={position}>
    <sphereGeometry args={[scale, 12, 10]} />
    <meshBasicMaterial color="#62b4ff" transparent opacity={.7} />
  </mesh>;
}

function LandslideScene({ motionEnabled }) {
  return <>
    <mesh position={[0, -.48, 0]} receiveShadow><cylinderGeometry args={[1.32, 1.38, .12, 64]} /><meshStandardMaterial color="#101a27" roughness={.85} /></mesh>
    <Terrain />
    <Terrain scale={[.46,.3,.46]} position={[-.78,.11,-.26]} color="#304965" />
    <Terrain scale={[.38,.24,.38]} position={[.78,.05,-.42]} color="#203650" />
    {[.69,.81,.94].map((r, i) => <mesh key={r} position={[0,-.39 + i * .1,0]} rotation={[Math.PI / 2,0,0]}>
      <torusGeometry args={[r, .012, 5, 72]} /><meshBasicMaterial color={i === 1 ? '#3f8ee1' : '#385b7c'} transparent opacity={.6} />
    </mesh>)}
    <mesh position={[.08,.44,.67]} rotation={[.1,-.3,-.38]}>
      <planeGeometry args={[.33,.58]} /><meshBasicMaterial color="#3188e8" transparent opacity={.16} side={THREE.DoubleSide} />
    </mesh>
    {[-.72,-.52,-.3,.35,.58,.81].map((x, i) => <Pine key={i} position={[x,-.43 + (i % 2) * .03,.62 + (i % 3) * .08]} scale={.55 + (i % 3) * .16} />)}
    {Array.from({length: 7}, (_, i) => <Rock key={i} offset={i} size={.055 + (i % 3) * .025} motionEnabled={motionEnabled} />)}
    {[[-.52,.61,.68],[-.3,.43,.78],[-.08,.28,.84],[.18,.08,.86],[.4,-.12,.79],[.61,-.31,.67]].map((p, i) => <RiskPoint key={i} position={p} scale={i % 2 ? .036 : .05} motionEnabled={motionEnabled} />)}
    <pointLight position={[1.2,.8,1.4]} color="#2789f6" intensity={12} distance={4} />
  </>;
}

function Beam({ start, end, color = '#62adff', opacity = .55 }) {
  const ref = useRef();
  useEffect(() => {
    if (!ref.current) return;
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);
    const direction = b.clone().sub(a);
    ref.current.position.copy(a).add(b).multiplyScalar(.5);
    ref.current.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), direction.clone().normalize());
    ref.current.scale.set(1, direction.length(), 1);
  }, [start, end]);
  return <mesh ref={ref}>
    <cylinderGeometry args={[.007,.007,1,6]} />
    <meshBasicMaterial color={color} transparent opacity={opacity} />
  </mesh>;
}

function NewsScene({ motionEnabled }) {
  const scan = useRef();
  useFrame(({ clock }) => { if (scan.current && motionEnabled) scan.current.position.y = .63 - ((clock.elapsedTime * .34) % 1.25); });
  const nodes = [[-.9,.48,.12],[.9,.42,.12],[-.95,-.38,.12],[.96,-.34,.12],[0,.89,-.08],[0,-.82,-.08]];
  return <>
    <mesh position={[0,0,-.08]} castShadow><boxGeometry args={[1.28,1.72,.08]} /><meshStandardMaterial color="#172333" roughness={.58} metalness={.22} /></mesh>
    <mesh position={[0,.55,.0]}><planeGeometry args={[.91,.16]} /><meshBasicMaterial color="#e4efff" /></mesh>
    {[.28,.05,-.18,-.4].map((y,i) => <mesh key={y} position={[-.12,y,.006]}><planeGeometry args={[.87 - (i%2)*.15,.035]} /><meshBasicMaterial color="#7890aa" transparent opacity={.68} /></mesh>)}
    <mesh position={[0,-.66,.015]}><planeGeometry args={[.77,.13]} /><meshBasicMaterial color="#1d5792" transparent opacity={.85} /></mesh>
    <mesh ref={scan} position={[0,.62,.08]}><planeGeometry args={[1.56,.022]} /><meshBasicMaterial color="#5cb3ff" transparent opacity={.84} /></mesh>
    {nodes.map((p,i) => <RiskPoint key={i} position={p} scale={.035} motionEnabled={motionEnabled} />)}
    {nodes.slice(0,4).map((p,i) => <Beam key={i} start={[p[0],p[1],p[2]]} end={[i%2===0 ? -.55 : .55, i<2 ? .5 : -.35,0]} opacity={.36} />)}
    <pointLight position={[0,.2,1.4]} color="#258cff" intensity={10} distance={3} />
  </>;
}

function AudioWave({ radius, motionEnabled, offset = 0 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current || !motionEnabled) return;
    const pulse = 1 + Math.sin(clock.elapsedTime * 1.35 + offset) * .055;
    ref.current.scale.setScalar(pulse);
    ref.current.material.opacity = .32 + Math.sin(clock.elapsedTime * 1.35 + offset) * .16;
  });
  return <mesh ref={ref} rotation={[Math.PI/2,0,0]} position={[0,-.02,.28]}>
    <torusGeometry args={[radius,.012,6,72]} /><meshBasicMaterial color="#57aaff" transparent opacity={.4} />
  </mesh>;
}

function RadioScene({ motionEnabled }) {
  return <>
    <Terrain scale={[1.18,.56,.58]} position={[0,-.06,-.62]} color="#1d3450" />
    <Terrain scale={[.78,.42,.42]} position={[-.54,.02,-.68]} color="#29486a" />
    <Terrain scale={[.63,.34,.34]} position={[.59,-.04,-.64]} color="#223d5b" />
    {[-.9,-.66,.66,.9].map((x,i) => <Pine key={x} position={[x,-.48,.24]} scale={.58+(i%2)*.14} />)}
    {[.48,.72,.97].map((r,i) => <AudioWave key={r} radius={r} offset={i*.9} motionEnabled={motionEnabled} />)}
    {[-.66,-.2,.32,.73].map((x,i) => <RiskPoint key={x} position={[x,.25 + (i%2)*.1,.35]} scale={.026} motionEnabled={motionEnabled} />)}
    <pointLight position={[-1,.8,1]} color="#328cff" intensity={8} distance={4} />
  </>;
}

function JobFinderScene({ motionEnabled }) {
  const cards = [[-.64,.27,.06],[.66,.26,.02],[.65,-.35,-.02]];
  return <>
    <mesh position={[-.02,0,-.18]}><boxGeometry args={[.62,.86,.07]} /><meshStandardMaterial color="#132236" metalness={.25} roughness={.48} /></mesh>
    <mesh position={[-.02,.2,-.13]}><circleGeometry args={[.12,24]} /><meshBasicMaterial color="#63b5ff" /></mesh>
    <mesh position={[-.02,-.1,-.13]}><planeGeometry args={[.34,.035]} /><meshBasicMaterial color="#d3e8ff" /></mesh>
    <mesh position={[-.02,-.21,-.13]}><planeGeometry args={[.26,.025]} /><meshBasicMaterial color="#537391" /></mesh>
    {cards.map((p,i) => <group key={i} position={p}>
      <mesh><boxGeometry args={[.52,.42,.055]} /><meshStandardMaterial color="#101d2d" metalness={.3} roughness={.45} /></mesh>
      <mesh position={[0,.1,.035]}><planeGeometry args={[.34,.025]} /><meshBasicMaterial color="#c3ddfa" /></mesh>
      <mesh position={[0,-.02,.035]}><planeGeometry args={[.38,.018]} /><meshBasicMaterial color="#6486aa" /></mesh>
      <mesh position={[0,-.11,.035]}><planeGeometry args={[.24,.018]} /><meshBasicMaterial color="#3388df" /></mesh>
    </group>)}
    {cards.map((p,i) => <Beam key={i} start={[-.02,0,-.08]} end={[p[0],p[1],p[2]]} opacity={.65} />)}
    {cards.map((p,i) => <RiskPoint key={`node-${i}`} position={[p[0],p[1],p[2]+.08]} scale={.04} motionEnabled={motionEnabled} />)}
    <pointLight position={[0,.2,1]} color="#278cff" intensity={9} distance={4} />
  </>;
}

function MobileDevice({ position, scale = 1, motionEnabled, offset = 0 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current || !motionEnabled) return;
    ref.current.rotation.y = Math.sin(clock.elapsedTime * .35 + offset) * .16;
    ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * .7 + offset) * .025;
  });
  return <group ref={ref} position={position} scale={scale}>
    <mesh castShadow><boxGeometry args={[.55,1.04,.085]} /><meshPhysicalMaterial color="#172333" metalness={.78} roughness={.23} clearcoat={1} /></mesh>
    <mesh position={[0,0,.046]}><planeGeometry args={[.48,.93]} /><meshBasicMaterial color="#071522" /></mesh>
    <mesh position={[0,.33,.05]}><planeGeometry args={[.34,.028]} /><meshBasicMaterial color="#53b1ff" transparent opacity={.9} /></mesh>
    <mesh position={[0,.20,.05]}><planeGeometry args={[.23,.017]} /><meshBasicMaterial color="#c1ddf7" transparent opacity={.76} /></mesh>
    <mesh position={[-.075,-.07,.05]}><circleGeometry args={[.055,20]} /><meshBasicMaterial color="#1876d1" /></mesh>
    <mesh position={[.075,-.07,.05]}><circleGeometry args={[.055,20]} /><meshBasicMaterial color="#4eb5ff" /></mesh>
    <mesh position={[0,-.29,.05]}><planeGeometry args={[.27,.018]} /><meshBasicMaterial color="#7893ae" transparent opacity={.72} /></mesh>
    <mesh position={[0,.465,.05]}><circleGeometry args={[.018,12]} /><meshBasicMaterial color="#8fcfff" /></mesh>
  </group>;
}

function MobileStoreScene({ motionEnabled }) {
  return <>
    <mesh position={[0,-.57,-.1]} receiveShadow><cylinderGeometry args={[1.16,1.22,.16,64]} /><meshStandardMaterial color="#101823" metalness={.7} roughness={.32} /></mesh>
    <mesh position={[0,-.475,-.1]}><torusGeometry args={[1.12,.012,6,72]} /><meshBasicMaterial color="#318ee8" transparent opacity={.8} /></mesh>
    <MobileDevice position={[0,.05,.16]} scale={1.05} motionEnabled={motionEnabled} />
    <MobileDevice position={[-.83,-.13,-.28]} scale={.59} motionEnabled={motionEnabled} offset={1.4} />
    <MobileDevice position={[.83,-.13,-.28]} scale={.59} motionEnabled={motionEnabled} offset={2.3} />
    <mesh position={[-.77,.62,-.32]} rotation={[0,.16,.05]}><boxGeometry args={[.66,.31,.035]} /><meshStandardMaterial color="#102136" metalness={.35} roughness={.42} emissive="#0c3260" emissiveIntensity={.4} /></mesh>
    <mesh position={[-.77,.64,-.295]}><planeGeometry args={[.43,.025]} /><meshBasicMaterial color="#74c2ff" /></mesh>
    <mesh position={[-.77,.56,-.295]}><planeGeometry args={[.31,.016]} /><meshBasicMaterial color="#8aa3bd" transparent opacity={.7} /></mesh>
    <mesh position={[.77,.62,-.32]} rotation={[0,-.16,-.05]}><boxGeometry args={[.66,.31,.035]} /><meshStandardMaterial color="#102136" metalness={.35} roughness={.42} emissive="#0c3260" emissiveIntensity={.4} /></mesh>
    <mesh position={[.77,.64,-.295]}><planeGeometry args={[.39,.025]} /><meshBasicMaterial color="#74c2ff" /></mesh>
    <mesh position={[.77,.56,-.295]}><planeGeometry args={[.34,.016]} /><meshBasicMaterial color="#8aa3bd" transparent opacity={.7} /></mesh>
    <Beam start={[-.44,.5,-.2]} end={[-.27,.26,-.05]} color="#5eb6ff" opacity={.52} />
    <Beam start={[.44,.5,-.2]} end={[.27,.26,-.05]} color="#5eb6ff" opacity={.52} />
    {[-.58,.58].map((x,i) => <RiskPoint key={x} position={[x,.43,.03]} scale={.026} motionEnabled={motionEnabled} />)}
    <pointLight position={[-1,.9,1.2]} color="#238cff" intensity={9} distance={4} />
    <pointLight position={[1,-.05,.7]} color="#42b4ff" intensity={5} distance={3} />
  </>;
}

const scenes = {
  identity: IdentityScene,
  landslide: LandslideScene,
  fakeNews: NewsScene,
  radio: RadioScene,
  jobFinder: JobFinderScene,
  mobiles: MobileStoreScene,
};

function SceneContents({ type, motionEnabled }) {
  const Scene = scenes[type] || IdentityScene;
  return <group position={type === 'identity' ? [.34,0,0] : [0,0,0]}><Scene motionEnabled={motionEnabled} /></group>;
}

export default function Interactive3DScene({ sceneType, poster, label, hero = false, splineScene = null }) {
  const hostRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(hero);
  const [canvasReady, setCanvasReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const reduceMotion = useReducedMotion();
  const openingActive = useOpeningActive();
  const sceneActive = active && !openingActive;
  const splineUrl = useMemo(() => {
    try {
      const url = new URL(splineScene);
      return url.protocol === 'https:' && url.hostname === 'my.spline.design' ? url.href : null;
    } catch { return null; }
  }, [splineScene]);

  useEffect(() => {
    setMounted(true);
    const media = window.matchMedia('(max-width: 640px)');
    const updateMobile = () => setIsMobile(media.matches);
    updateMobile();
    media.addEventListener?.('change', updateMobile);
    return () => media.removeEventListener?.('change', updateMobile);
  }, []);

  useEffect(() => {
    if (openingActive) return undefined;
    if (hero) return undefined;
    if (!hostRef.current) return undefined;
    if (!('IntersectionObserver' in window)) { setActive(true); return undefined; }

    let idleTimer;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.clearTimeout(idleTimer);
        setActive(true);
      } else {
        idleTimer = window.setTimeout(() => setActive(false), 1300);
      }
    }, { rootMargin: '180px 0px', threshold: .01 });
    observer.observe(hostRef.current);
    return () => { window.clearTimeout(idleTimer); observer.disconnect(); };
  }, [hero, openingActive]);

  useEffect(() => {
    if (openingActive) setActive(false);
    else if (hero) setActive(true);
  }, [openingActive, hero]);

  return <div ref={hostRef} className={`interactive-3d-scene${hero ? ' interactive-3d-hero' : ''}`} role="img" aria-label={label || `${sceneType} 3D visualization`}>
    {poster && <img className={`scene-poster${canvasReady ? ' scene-poster-dim' : ''}`} src={poster} alt="" loading="lazy" draggable="false" />}
    {mounted && sceneActive && splineUrl ? <iframe className="spline-scene-frame" src={splineUrl} title={label || `${sceneType} Spline 3D scene`} loading="lazy" tabIndex={-1} aria-hidden="true" /> : mounted && sceneActive && <Canvas
      className="scene-canvas"
      dpr={isMobile ? 1 : hero ? [1,1.5] : [1,1.2]}
      frameloop={reduceMotion ? 'demand' : 'always'}
      camera={{ position: [0,.08,hero ? 4.25 : 3.65], fov: hero ? 37 : 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power', stencil: false, depth: true }}
      shadows={!isMobile}
      onCreated={({ gl }) => { gl.setClearColor('#05070a',0); setCanvasReady(true); }}
      fallback={<div className="scene-webgl-fallback">Interactive scene unavailable</div>}
    >
      <fog attach="fog" args={['#05070a',3.4,8]} />
      <ambientLight intensity={.72} color="#c9e2ff" />
      <directionalLight position={[-2.8,4.5,3]} intensity={2.2} color="#d6eaff" castShadow shadow-mapSize-width={hero ? 768 : 512} shadow-mapSize-height={hero ? 768 : 512} />
      <pointLight position={[2,-1,2]} color="#1658a3" intensity={4} distance={6} />
      <SceneContents type={sceneType} motionEnabled={!reduceMotion} />
    </Canvas>}
  </div>;
}
