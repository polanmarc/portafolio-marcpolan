import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function useThreeScene() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000)
    camera.position.z = 25
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    const torus = new THREE.Mesh(new THREE.TorusKnotGeometry(6, 1.8, 128, 32), new THREE.MeshBasicMaterial({ color: 0x22c55e, wireframe: true, transparent: true, opacity: .25 }))
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(3, 1), new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: .4 }))
    scene.add(torus, core)
    const count = 350
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < positions.length; i += 1) positions[i] = (Math.random() - .5) * 80
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particles = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0x22c55e, size: .35, transparent: true, opacity: .7 }))
    scene.add(particles)
    let frame; let mouseX = 0; let mouseY = 0; let targetX = 0; let targetY = 0
    const resize = () => { const { width, height } = canvas.getBoundingClientRect(); camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height, false); renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) }
    const move = (event) => { const point = event.touches?.[0] || event; mouseX = (point.clientX - window.innerWidth / 2) * .0015; mouseY = (point.clientY - window.innerHeight / 2) * .0015 }
    const clock = new THREE.Clock()
    const animate = () => { const elapsed = clock.getElapsedTime(); targetX += (mouseX - targetX) * .05; targetY += (mouseY - targetY) * .05; torus.rotation.set(elapsed * .2 + targetY * 2, elapsed * .25 + targetX * 2, 0); core.rotation.set(-elapsed * .3, -elapsed * .4, 0); particles.rotation.set(elapsed * .03 + targetY, elapsed * .05 + targetX, 0); renderer.render(scene, camera); frame = requestAnimationFrame(animate) }
    resize(); animate(); window.addEventListener('resize', resize); window.addEventListener('pointermove', move); window.addEventListener('touchmove', move, { passive: true })
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move); window.removeEventListener('touchmove', move); geometry.dispose(); torus.geometry.dispose(); torus.material.dispose(); core.geometry.dispose(); core.material.dispose(); particles.material.dispose(); renderer.dispose() }
  }, [])
  return canvasRef
}
