import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

const Paddle = ({ position, height }) => {
    return (
        <mesh position={[position.x, position.y, 0]}>
            <boxGeometry args={[1, height / 10, 1]} />
            <meshStandardMaterial
                color="#06b6d4"
                emissive="#0891b2"
                emissiveIntensity={0.5}
                metalness={0.8}
                roughness={0.2}
            />
        </mesh>
    )
}

const Ball = ({ position }) => {
    const meshRef = useRef()

    useFrame(() => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.05
            meshRef.current.rotation.y += 0.05
        }
    })

    return (
        <mesh ref={meshRef} position={[position.x, position.y, 0]}>
            <sphereGeometry args={[0.5, 16, 16]} />
            <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.6}
                metalness={0.9}
                roughness={0.1}
            />
            <pointLight color="#ffffff" intensity={3} distance={10} />
        </mesh>
    )
}

const Table = ({ width, height }) => {
    return (
        <group>
            <mesh position={[0, 0, -1]} receiveShadow>
                <planeGeometry args={[width / 10, height / 10]} />
                <meshStandardMaterial
                    color="#1a1a2e"
                    metalness={0.9}
                    roughness={0.1}
                />
            </mesh>

            {/* Center line */}
            <mesh position={[0, 0, -0.5]}>
                <boxGeometry args={[0.2, height / 10, 0.1]} />
                <meshStandardMaterial
                    color="#6366f1"
                    emissive="#6366f1"
                    emissiveIntensity={0.3}
                    opacity={0.5}
                    transparent
                />
            </mesh>
        </group>
    )
}

const PongCanvas = ({ leftPaddle, rightPaddle, ball, canvasWidth, canvasHeight, paddleWidth, paddleHeight, ballSize }) => {
    // Normalize coordinates to 3D space
    const normalize = (val, max) => (val / max) * 60 - 30

    return (
        <Canvas
            camera={{ position: [0, 0, 50], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
        >
            <color attach="background" args={['#0a0a0f']} />
            <ambientLight intensity={0.3} />
            <directionalLight position={[10, 10, 5]} intensity={0.8} />
            <pointLight position={[0, 0, 20]} intensity={0.5} color="#06b6d4" />

            <Table width={canvasWidth} height={canvasHeight} />

            <Paddle
                position={{
                    x: normalize(paddleWidth, canvasWidth),
                    y: normalize(leftPaddle + paddleHeight / 2, canvasHeight)
                }}
                height={paddleHeight}
            />

            <Paddle
                position={{
                    x: normalize(canvasWidth - paddleWidth, canvasWidth),
                    y: normalize(rightPaddle + paddleHeight / 2, canvasHeight)
                }}
                height={paddleHeight}
            />

            <Ball
                position={{
                    x: normalize(ball.x, canvasWidth),
                    y: normalize(ball.y, canvasHeight)
                }}
            />
        </Canvas>
    )
}

export default PongCanvas
