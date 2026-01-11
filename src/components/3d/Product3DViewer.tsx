'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
    OrbitControls,
    useGLTF,
    Environment,
    ContactShadows,
    PresentationControls,
    Html,
    useProgress
} from '@react-three/drei';
import { motion } from 'framer-motion';
import { RotateCcw, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import * as THREE from 'three';

// ========================================
// Product3DViewer Component
// React Three Fiber 기반 3D 모델 뷰어
// 마우스로 회전/줌 가능
// ========================================

interface Product3DViewerProps {
    modelUrl: string;
    className?: string;
    autoRotate?: boolean;
    showControls?: boolean;
}

export function Product3DViewer({
    modelUrl,
    className,
    autoRotate = true,
    showControls = true
}: Product3DViewerProps) {
    const controlsRef = useRef<any>(null);

    const handleReset = () => {
        if (controlsRef.current) {
            controlsRef.current.reset();
        }
    };

    const handleZoomIn = () => {
        if (controlsRef.current) {
            const camera = controlsRef.current.object;
            camera.position.multiplyScalar(0.8);
            controlsRef.current.update();
        }
    };

    const handleZoomOut = () => {
        if (controlsRef.current) {
            const camera = controlsRef.current.object;
            camera.position.multiplyScalar(1.2);
            controlsRef.current.update();
        }
    };

    return (
        <div className={cn('relative w-full aspect-square bg-background-tertiary rounded-3xl overflow-hidden', className)}>
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ preserveDrawingBuffer: true, antialias: true }}
                dpr={[1, 2]}
            >
                <Suspense fallback={<Loader />}>
                    {/* Lighting */}
                    <ambientLight intensity={0.5} />
                    <spotLight
                        position={[10, 10, 10]}
                        angle={0.15}
                        penumbra={1}
                        intensity={1}
                        castShadow
                    />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} />

                    {/* Environment for realistic reflections */}
                    <Environment preset="studio" />

                    {/* 3D Model */}
                    <PresentationControls
                        global
                        config={{ mass: 2, tension: 500 }}
                        snap={{ mass: 4, tension: 1500 }}
                        rotation={[0, 0.3, 0]}
                        polar={[-Math.PI / 3, Math.PI / 3]}
                        azimuth={[-Math.PI / 1.4, Math.PI / 2]}
                    >
                        <Model url={modelUrl} />
                    </PresentationControls>

                    {/* Shadow */}
                    <ContactShadows
                        position={[0, -1.5, 0]}
                        opacity={0.4}
                        scale={10}
                        blur={2.5}
                        far={4}
                    />

                    {/* Controls */}
                    <OrbitControls
                        ref={controlsRef}
                        autoRotate={autoRotate}
                        autoRotateSpeed={2}
                        enablePan={false}
                        minDistance={3}
                        maxDistance={10}
                        minPolarAngle={Math.PI / 6}
                        maxPolarAngle={Math.PI / 2}
                    />
                </Suspense>
            </Canvas>

            {/* Control Buttons */}
            {showControls && (
                <div className="absolute bottom-4 right-4 flex gap-2">
                    <ControlButton onClick={handleZoomIn} icon={<ZoomIn className="w-4 h-4" />} label="확대" />
                    <ControlButton onClick={handleZoomOut} icon={<ZoomOut className="w-4 h-4" />} label="축소" />
                    <ControlButton onClick={handleReset} icon={<RotateCcw className="w-4 h-4" />} label="초기화" />
                </div>
            )}

            {/* Instructions */}
            <div className="absolute bottom-4 left-4 text-xs text-foreground-muted bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
                🖱️ 드래그하여 회전 · 스크롤하여 확대
            </div>
        </div>
    );
}

// ========================================
// 3D Model Component
// ========================================

interface ModelProps {
    url: string;
}

function Model({ url }: ModelProps) {
    const { scene } = useGLTF(url);
    const meshRef = useRef<THREE.Group>(null);

    // Center and scale the model
    useFrame(() => {
        if (meshRef.current) {
            // Subtle floating animation
            meshRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.05;
        }
    });

    return (
        <primitive
            ref={meshRef}
            object={scene}
            scale={1.5}
            position={[0, 0, 0]}
        />
    );
}

// ========================================
// Fallback 3D Object (when no .glb file)
// ========================================

export function FallbackModel() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
        }
    });

    return (
        <mesh ref={meshRef} castShadow>
            <boxGeometry args={[1.5, 2, 0.3]} />
            <meshStandardMaterial
                color="#D4AF37"
                metalness={0.8}
                roughness={0.2}
            />
        </mesh>
    );
}

// ========================================
// Demo 3D Viewer (Fallback 사용)
// ========================================

export function Product3DViewerDemo({ className }: { className?: string }) {
    const controlsRef = useRef<any>(null);

    const handleReset = () => {
        if (controlsRef.current) {
            controlsRef.current.reset();
        }
    };

    return (
        <div className={cn('relative w-full aspect-square bg-background-tertiary rounded-3xl overflow-hidden', className)}>
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ preserveDrawingBuffer: true, antialias: true }}
                dpr={[1, 2]}
            >
                <Suspense fallback={<Loader />}>
                    {/* Lighting */}
                    <ambientLight intensity={0.6} />
                    <spotLight
                        position={[10, 10, 10]}
                        angle={0.15}
                        penumbra={1}
                        intensity={1.5}
                        castShadow
                    />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#E5C158" />

                    {/* Environment */}
                    <Environment preset="studio" />

                    {/* Fallback 3D Object */}
                    <FallbackModel />

                    {/* Shadow */}
                    <ContactShadows
                        position={[0, -1.5, 0]}
                        opacity={0.4}
                        scale={10}
                        blur={2.5}
                        far={4}
                    />

                    {/* Controls */}
                    <OrbitControls
                        ref={controlsRef}
                        autoRotate
                        autoRotateSpeed={2}
                        enablePan={false}
                        minDistance={3}
                        maxDistance={8}
                    />
                </Suspense>
            </Canvas>

            {/* Control Buttons */}
            <div className="absolute bottom-4 right-4 flex gap-2">
                <ControlButton onClick={handleReset} icon={<RotateCcw className="w-4 h-4" />} label="초기화" />
                <ControlButton onClick={() => { }} icon={<Maximize2 className="w-4 h-4" />} label="전체화면" />
            </div>

            {/* Instructions */}
            <div className="absolute bottom-4 left-4 text-xs text-foreground-muted bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
                🖱️ 드래그하여 회전 · 스크롤하여 확대
            </div>

            {/* 3D Badge */}
            <div className="absolute top-4 left-4 px-3 py-1.5 bg-primary text-background text-xs font-bold rounded-full">
                3D VIEW
            </div>
        </div>
    );
}

// ========================================
// Loading Component
// ========================================

function Loader() {
    const { progress } = useProgress();

    return (
        <Html center>
            <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-foreground-muted">
                    {progress.toFixed(0)}% 로딩중...
                </p>
            </div>
        </Html>
    );
}

// ========================================
// Control Button Component
// ========================================

interface ControlButtonProps {
    onClick: () => void;
    icon: React.ReactNode;
    label: string;
}

function ControlButton({ onClick, icon, label }: ControlButtonProps) {
    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={cn(
                'p-2.5 rounded-xl',
                'bg-background/80 backdrop-blur-sm',
                'border border-border',
                'hover:bg-card hover:border-primary/30',
                'transition-colors'
            )}
            title={label}
        >
            {icon}
        </motion.button>
    );
}
