'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cloud, Stars } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Landscape(){
 const terrain=useMemo(()=>{const g=new THREE.PlaneGeometry(22,18,120,100);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const hills=Math.sin(x*.48)*.22+Math.cos(z*.52)*.26+Math.sin((x+z)*.23)*.4; p.setY(i,hills);}g.computeVertexNormals();return g},[]);
 const grass=useMemo(()=>{const g=new THREE.BufferGeometry();const n=950;const pts=new Float32Array(n*3);for(let i=0;i<n;i++){const x=(Math.random()-.5)*17,z=(Math.random()-.5)*13;pts[i*3]=x;pts[i*3+1]=Math.sin(x*.48)*.22+Math.cos(z*.52)*.26+Math.sin((x+z)*.23)*.4+.03;pts[i*3+2]=z;}g.setAttribute('position',new THREE.BufferAttribute(pts,3));return g},[]);
 return <group position={[0,-1.8,-2]}><mesh geometry={terrain} receiveShadow><meshStandardMaterial color="#7ebc73" roughness={1}/></mesh><points geometry={grass}><pointsMaterial color="#b7df9b" size={.035} sizeAttenuation/></points><mesh position={[0,-1.2,0]}><sphereGeometry args={[9,64,32]}/><meshStandardMaterial color="#6e9d66" roughness={1}/></mesh></group>
}
function Tree({position,scale=1}:{position:[number,number,number],scale?:number}){return <group position={position} scale={scale}><mesh castShadow position={[0,.55,0]}><cylinderGeometry args={[.09,.14,1.15,8]}/><meshStandardMaterial color="#765239" roughness={1}/></mesh><mesh castShadow position={[0,1.15,0]}><coneGeometry args={[.65,1.35,9]}/><meshStandardMaterial color="#3f9865" roughness={1}/></mesh><mesh position={[0,1.65,0]}><coneGeometry args={[.42,.9,9]}/><meshStandardMaterial color="#6cb982" roughness={1}/></mesh></group>}
function Birds() {
  const flock = useRef<THREE.Group>(null);
  const wings = useRef<(THREE.Group | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (flock.current) {
      flock.current.position.x = Math.sin(t * 0.22) * 4;
      flock.current.position.y = 2.8 + Math.sin(t * 0.6) * 0.25;
      flock.current.position.z = -5 + Math.cos(t * 0.18) * 1.4;
    }

    wings.current.forEach((w, i) => {
      if (w) {
        w.rotation.z = Math.sin(t * 5 + i) * 0.45;
      }
    });
  });

  return (
    <group ref={flock}>
      {Array.from({ length: 6 }, (_, i) => (
        <group
          key={i}
          position={[i * 0.45 - 1.2, Math.sin(i) * 0.35, 0]}
          scale={0.22 + i * 0.025}
        >
          <mesh>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshBasicMaterial color="#294c61" />
          </mesh>

          <group
            ref={(el) => {
              wings.current[i] = el;
            }}
          >
            <mesh
              position={[-0.23, 0.05, 0]}
              rotation={[0, 0, 0.28]}
            >
              <coneGeometry args={[0.12, 0.48, 3]} />
              <meshBasicMaterial color="#294c61" />
            </mesh>

            <mesh
              position={[0.23, 0.05, 0]}
              rotation={[0, 0, -0.28]}
            >
              <coneGeometry args={[0.12, 0.48, 3]} />
              <meshBasicMaterial color="#294c61" />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
function Sun(){const sun=useRef<THREE.Mesh>(null);useFrame(({clock})=>{if(sun.current){sun.current.position.y=5.5+Math.sin(clock.elapsedTime*.15)*.1}});return <group><mesh ref={sun} position={[0,5.5,-14]}><sphereGeometry args={[2.1,48,48]}/><meshBasicMaterial color="#ffe7a2"/></mesh><pointLight position={[0,5,-8]} color="#ffe5a6" intensity={3.5} distance={60}/></group>}
function CameraJourney(){useFrame(({camera})=>{const max=document.documentElement.scrollHeight-window.innerHeight;const p=max>0?Math.min(1,window.scrollY/max):0;camera.position.set(Math.sin(p*2.4)*1.5,2.4+p*2.2,9-p*3.2);camera.lookAt(Math.sin(p*1.8)*.4,p*.65,-2);});return null}
export default function Cinematic3D(){return <div className="cinematic-3d" aria-hidden="true"><Canvas shadows camera={{position:[0,2.4,9],fov:48}} dpr={[1,2]} gl={{antialias:true,alpha:true}}><color attach="background" args={['#b9e4ff']}/><fog attach="fog" args={['#c9edff',13,48]}/><ambientLight intensity={1.8}/><hemisphereLight args={['#eafaff','#668d57',2.2]}/><directionalLight castShadow position={[-5,8,4]} intensity={2.7} color="#fff2cf"/><Sun/><Landscape/>{Array.from({length:18},(_,i)=><Tree key={i} position={[(i%6-2.5)*2.3,-1.25,-(Math.floor(i/6)*2.5)-2]} scale={.65+(i%3)*.22}/>)}<Cloud position={[-7,2,-5]} opacity={.72} speed={.16} width={10} depth={4} segments={24} color="#fff"/><Cloud position={[7,1,-7]} opacity={.78} speed={.2} width={12} depth={4} segments={24} color="#fff"/><Cloud position={[0,5,-13]} opacity={.55} speed={.12} width={17} depth={5} segments={28} color="#f4fbff"/><Birds/><Stars radius={80} depth={45} count={180} factor={1.2} fade/><CameraJourney/></Canvas></div>}
