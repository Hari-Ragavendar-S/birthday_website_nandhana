import { useRef, Suspense, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber'
import { OrbitControls, Sphere, Html } from '@react-three/drei'
import { TextureLoader } from 'three'
import * as THREE from 'three'
import './Globe3D.css'

// 7 Continents with real geographic coordinates
const continents = [
  { 
    name: 'Asia', 
    lat: 30.0479, 
    lon: 95.6197, 
    photo: '/images/photo1.jpeg',
    color: '#FF6B6B'
  },
  { 
    name: 'Europe', 
    lat: 54.5260, 
    lon: 20.2551, 
    photo: '/images/photo2.jpeg',
    color: '#4ECDC4'
  },
  { 
    name: 'Africa', 
    lat: 5.0000, 
    lon: 25.0000, 
    photo: '/images/photo3.jpeg',
    color: '#FFD93D'
  },
  { 
    name: 'North America', 
    lat: 48.0000, 
    lon: -100.0000, 
    photo: '/images/photo4.jpeg',
    color: '#95E1D3'
  },
  { 
    name: 'South America', 
    lat: -15.0000, 
    lon: -60.0000, 
    photo: '/images/photo5.jpeg',
    color: '#F38181'
  },
  { 
    name: 'Australia', 
    lat: -27.0000, 
    lon: 135.0000, 
    photo: '/images/photo6.jpeg',
    color: '#AA96DA'
  },
  { 
    name: 'Antarctica', 
    lat: -75.0000, 
    lon: 0.0000, 
    photo: '/hero.jpeg',
    color: '#A8E6CF'
  }
]

// Convert lat/lon to 3D sphere coordinates
function latLonToVector3(lat, lon, radius = 4) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  
  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)
  
  return new THREE.Vector3(x, y, z)
}

// Continent marker with HTML label
function ContinentMarker({ continent, onClick, isSelected }) {
  const position = latLonToVector3(continent.lat, continent.lon)
  
  return (
    <group position={position}>
      {/* Pin marker */}
      <mesh
        onClick={(e) => {
          e.stopPropagation()
          onClick(continent)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
      >
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial
          color={continent.color}
          emissive={continent.color}
          emissiveIntensity={isSelected ? 2 : 1}
        />
      </mesh>

      {/* Pulse ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.15, 0.2, 32]} />
        <meshBasicMaterial
          color={continent.color}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* HTML Label */}
      <Html distanceFactor={10} center>
        <div 
          className={`continent-marker ${isSelected ? 'selected' : ''}`}
          style={{ '--marker-color': continent.color }}
          onClick={(e) => {
            e.stopPropagation()
            onClick(continent)
          }}
        >
          <div className="marker-label">{continent.name}</div>
        </div>
      </Html>
    </group>
  )
}

// Photo popup
function PhotoPopup({ continent, onClose }) {
  if (!continent) return null

  return (
    <div className="photo-popup" onClick={onClose}>
      <div className="photo-popup-content" onClick={(e) => e.stopPropagation()}>
        <button className="photo-close" onClick={onClose}>✕</button>
        <div className="photo-header" style={{ backgroundColor: continent.color }}>
          <h3>{continent.name}</h3>
        </div>
        <div className="photo-image-container">
          <img 
            src={continent.photo} 
            alt={continent.name}
            className={continent.name === 'Africa' ? 'photo-portrait' : ''}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  )
}

// Main Globe with Earth texture
function EarthGlobe({ selectedContinent, onContinentClick }) {
  const groupRef = useRef()
  const meshRef = useRef()
  
  // Load real Earth texture with continents
  const earthTexture = useLoader(
    THREE.TextureLoader,
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg'
  )

  // Set initial rotation to show Asia
  useEffect(() => {
    if (groupRef.current) {
      // Rotate to show Asia (adjust Y rotation)
      groupRef.current.rotation.y = -2.5 // Asia facing front
    }
  }, [])

  // Floating animation only (no auto-rotate)
  useFrame((state, delta) => {
    // Subtle floating
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[4, 64, 64]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Atmosphere glow */}
      <Sphere args={[4.15, 32, 32]}>
        <meshBasicMaterial
          color="#87CEEB"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Continent markers */}
      {continents.map((continent, index) => (
        <ContinentMarker
          key={index}
          continent={continent}
          onClick={onContinentClick}
          isSelected={selectedContinent?.name === continent.name}
        />
      ))}
    </group>
  )
}

// Loading fallback
function LoadingEarth() {
  return (
    <Sphere args={[4, 32, 32]}>
      <meshStandardMaterial
        color="#FFC58F"
        wireframe
        transparent
        opacity={0.4}
      />
    </Sphere>
  )
}

// Main component
export default function Globe3D() {
  const [selectedContinent, setSelectedContinent] = useState(null)

  const handleContinentClick = (continent) => {
    setSelectedContinent(continent)
  }

  const handleClosePhoto = () => {
    setSelectedContinent(null)
  }

  return (
    <>
      <div className={`globe-canvas-wrapper ${selectedContinent ? 'globe-hidden' : ''}`}>
        <Canvas
          camera={{ position: [0, 0, 9], fov: 55 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
          }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 3, 5]} intensity={1.5} color="#FFF4E5" />
          <pointLight position={[-5, 3, -5]} intensity={0.6} color="#FFA751" />
          <pointLight position={[5, -3, 5]} intensity={0.4} color="#FFD966" />

          <Suspense fallback={<LoadingEarth />}>
            <EarthGlobe
              selectedContinent={selectedContinent}
              onContinentClick={handleContinentClick}
            />
          </Suspense>

          <OrbitControls
            enableZoom={true}
            enablePan={false}
            enableRotate={true}
            minDistance={6}
            maxDistance={15}
            rotateSpeed={0.5}
            zoomSpeed={0.8}
            autoRotate={false}
            autoRotateSpeed={0.3}
          />
        </Canvas>
      </div>

      <PhotoPopup continent={selectedContinent} onClose={handleClosePhoto} />
    </>
  )
}
