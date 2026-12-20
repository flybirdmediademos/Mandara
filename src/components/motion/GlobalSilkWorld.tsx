import React, { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import * as THREE from 'three'
import { prefersReducedMotion } from '../../lib/utils'

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function createSoftCircleTexture(): THREE.CanvasTexture {
  const size = 64
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255, 244, 214, 1)')
  g.addColorStop(0.35, 'rgba(229, 200, 140, 0.7)')
  g.addColorStop(1, 'rgba(229, 200, 140, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(c)
  return tex
}

/**
 * GlobalSilkWorld — One persistent, neat, museum-grade Three.js 3D scene
 * living behind the ENTIRE Mandara website from Hero to Footer.
 * Features:
 * - Sculptural dual flowing silk saree ribbons (smooth clearcoat sheen, gold edge trim)
 * - 3 razor-thin orbiting antique-gold architectural halo rings
 * - 12 minimal faceted gold temple-diamond motifs in deep 3D parallax
 * - Soft circular golden zari dust motes (no harsh squares)
 * - Full-page scroll-driven camera orbit & silk color transitions
 */
export const GlobalSilkWorld: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const { pathname } = useLocation()
  const isHomeRef = useRef(pathname === '/')
  isHomeRef.current = pathname === '/'

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced = prefersReducedMotion()

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(0, 0, 12.2)

    // Refined Studio Three-Point Lighting
    const hemi = new THREE.HemisphereLight('#fff4de', '#3b1020', 1.25)
    const keyLight = new THREE.DirectionalLight('#f5ddb0', 2.8)
    keyLight.position.set(6, 7, 8)
    const rimLight = new THREE.DirectionalLight('#cfa963', 1.8)
    rimLight.position.set(-7, -2, 5)
    const fillLight = new THREE.PointLight('#ffe8be', 2.0, 26)
    fillLight.position.set(0, 2, 5)
    scene.add(hemi, keyLight, rimLight, fillLight)

    // Neat Luxury Materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#cfa963',
      metalness: 0.9,
      roughness: 0.22,
      emissive: '#3e2b0f',
      emissiveIntensity: 0.22,
    })
    const champagneMat = new THREE.MeshStandardMaterial({
      color: '#ead9b8',
      metalness: 0.82,
      roughness: 0.28,
      transparent: true,
      opacity: 0.85,
    })
    const silkMainMat = new THREE.MeshPhysicalMaterial({
      color: '#6e172c',
      metalness: 0.14,
      roughness: 0.32,
      clearcoat: 0.72,
      clearcoatRoughness: 0.24,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88,
      emissive: '#280611',
      emissiveIntensity: 0.22,
    })
    const silkSecondMat = new THREE.MeshPhysicalMaterial({
      color: '#c29a56',
      metalness: 0.42,
      roughness: 0.3,
      clearcoat: 0.6,
      clearcoatRoughness: 0.25,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.48,
      emissive: '#3b290e',
      emissiveIntensity: 0.14,
    })

    // 1. Primary Sculptural Flowing Silk Saree Ribbon
    const ribbonGeo1 = new THREE.PlaneGeometry(16, 3.2, 84, 18)
    const ribbonBase1 = Float32Array.from(ribbonGeo1.attributes.position.array as Float32Array)
    const ribbon1 = new THREE.Mesh(ribbonGeo1, silkMainMat)
    ribbon1.position.set(0, -0.4, -2.2)
    ribbon1.rotation.set(-0.26, 0.1, -0.09)

    // Razor-thin gold zari borders integrated cleanly into the silk edges
    const trimGeo = new THREE.PlaneGeometry(16, 0.08, 84, 1)
    const trimBase = Float32Array.from(trimGeo.attributes.position.array as Float32Array)
    const trimTop = new THREE.Mesh(trimGeo, goldMat)
    trimTop.position.set(0, 1.56, 0.02)
    const trimBot = new THREE.Mesh(trimGeo, goldMat)
    trimBot.position.set(0, -1.56, 0.02)
    ribbon1.add(trimTop, trimBot)
    scene.add(ribbon1)

    // 2. Secondary Gossamer Gold Silk Veil (floating softly higher & deeper)
    const ribbonGeo2 = new THREE.PlaneGeometry(15, 1.5, 68, 10)
    const ribbonBase2 = Float32Array.from(ribbonGeo2.attributes.position.array as Float32Array)
    const ribbon2 = new THREE.Mesh(ribbonGeo2, silkSecondMat)
    ribbon2.position.set(0, 1.85, -3.4)
    ribbon2.rotation.set(0.18, -0.14, 0.11)
    scene.add(ribbon2)

    // 3. Neat Architectural Orbiting Golden Halo Rings (clean exhibition sculpture)
    const haloGroup = new THREE.Group()
    const haloSpecs = [
      { r: 2.35, tube: 0.013, rx: 0.32, ry: 0.18, mat: goldMat },
      { r: 2.95, tube: 0.009, rx: -0.48, ry: 0.25, mat: champagneMat },
      { r: 3.65, tube: 0.008, rx: 0.18, ry: -0.35, mat: goldMat },
    ]
    const haloMeshes = haloSpecs.map((s) => {
      const geo = new THREE.TorusGeometry(s.r, s.tube, 12, 160)
      const mesh = new THREE.Mesh(geo, s.mat)
      mesh.rotation.set(s.rx, s.ry, 0)
      haloGroup.add(mesh)
      return mesh
    })
    haloGroup.position.set(1.8, 0.1, -1.8)
    scene.add(haloGroup)

    // 4. Minimal Faceted Golden Temple Diamonds (floating symmetrically in deep margins)
    const diamondGroup = new THREE.Group()
    const diamondGeo = new THREE.OctahedronGeometry(0.12, 0)
    const diamonds: { mesh: THREE.Mesh; baseX: number; baseY: number; phase: number; speed: number }[] = []
    for (let i = 0; i < 12; i++) {
      const side = i % 2 === 0 ? -1 : 1
      const m = new THREE.Mesh(diamondGeo, i % 3 === 0 ? champagneMat : goldMat)
      const baseX = side * (3.6 + (i % 4) * 1.15)
      const baseY = ((i / 11) - 0.5) * 6.4
      const baseZ = -2.2 - (i % 3) * 1.2
      m.position.set(baseX, baseY, baseZ)
      m.scale.set(0.85, 1.35, 0.85)
      diamondGroup.add(m)
      diamonds.push({
        mesh: m,
        baseX,
        baseY,
        phase: i * 0.9,
        speed: 0.4 + (i % 3) * 0.22,
      })
    }
    scene.add(diamondGroup)

    // 5. Soft Circular Zari Stardust Motes
    const DUST = 200
    const dustPos = new Float32Array(DUST * 3)
    for (let i = 0; i < DUST; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 20
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 12
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 9 - 2
    }
    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
    const dotTex = createSoftCircleTexture()
    const dustMat = new THREE.PointsMaterial({
      map: dotTex,
      color: '#f2dfb8',
      size: 0.14,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const dust = new THREE.Points(dustGeo, dustMat)
    scene.add(dust)

    // State trackers
    let scrollTarget = 0
    let scrollSmooth = 0
    let mouseX = 0
    let mouseY = 0

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollTarget = clamp01(window.scrollY / maxScroll)
    }
    const onPointer = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = (e.clientY / window.innerHeight) * 2 - 1
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointer, { passive: true })

    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.position.z = w < 768 ? 15.8 : 12.2
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    // Palette journey keyframes across the entire scroll height
    const paletteStops = [
      { p: 0.0, c: new THREE.Color('#6e172c') }, // Imperial Burgundy
      { p: 0.18, c: new THREE.Color('#82463a') }, // Copper Rose
      { p: 0.36, c: new THREE.Color('#1d4b3b') }, // Marakatha Emerald
      { p: 0.55, c: new THREE.Color('#9a7335') }, // Temple Gold
      { p: 0.72, c: new THREE.Color('#7f3f4a') }, // Heritage Rose
      { p: 0.88, c: new THREE.Color('#5a1427') }, // Deep Maroon
      { p: 1.0, c: new THREE.Color('#3e0e1c') }, // Final Velvet Burgundy
    ]
    const mixedColor = new THREE.Color()

    const clock = new THREE.Clock()
    let rafId = 0

    const render = () => {
      rafId = requestAnimationFrame(render)
      const t = clock.getElapsedTime()
      const ease = reduced ? 1 : 0.06
      scrollSmooth = lerp(scrollSmooth, scrollTarget, ease)
      const p = scrollSmooth

      // Update silk ribbon color smoothly across full document scroll
      let a = paletteStops[0]
      let b = paletteStops[paletteStops.length - 1]
      for (let i = 0; i < paletteStops.length - 1; i++) {
        if (p >= paletteStops[i].p && p <= paletteStops[i + 1].p) {
          a = paletteStops[i]
          b = paletteStops[i + 1]
          break
        }
      }
      const localT = clamp01((p - a.p) / Math.max(0.0001, b.p - a.p))
      mixedColor.copy(a.c).lerp(b.c, localT)
      silkMainMat.color.copy(mixedColor)

      // Soften opacity slightly on inner shopping pages so reading stays effortless
      const targetOpacity = isHomeRef.current ? 0.84 : 0.42
      silkMainMat.opacity = lerp(silkMainMat.opacity, targetOpacity, 0.05)

      // Continuous graceful camera orbit across the ENTIRE page
      const camX = Math.sin(p * Math.PI * 2.2) * 1.1 + mouseX * 0.45
      const camY = Math.cos(p * Math.PI * 1.5) * 0.45 - mouseY * 0.3
      camera.position.x = lerp(camera.position.x, camX, 0.05)
      camera.position.y = lerp(camera.position.y, camY, 0.05)
      camera.lookAt(0, 0, -2)

      // Ribbon 1 — fluid slow silk fold motion + gentle scroll twist
      const pos1 = ribbonGeo1.attributes.position as THREE.BufferAttribute
      const arr1 = pos1.array as Float32Array
      const posTop = trimGeo.attributes.position as THREE.BufferAttribute
      const arrTop = posTop.array as Float32Array
      for (let i = 0; i < arr1.length; i += 3) {
        const bx = ribbonBase1[i]
        const by = ribbonBase1[i + 1]
        const wave =
          Math.sin(bx * 0.44 + t * 0.72 + p * 7.5) * 0.62 +
          Math.cos(by * 0.9 - t * 0.55) * 0.22 +
          Math.sin(bx * 0.18 - p * 3.0) * 0.35
        arr1[i + 2] = wave
      }
      pos1.needsUpdate = true
      ribbonGeo1.computeVertexNormals()

      // Keep top/bottom zari border ribbons synced neatly with the silk edge wave
      for (let i = 0; i < arrTop.length; i += 3) {
        const bx = trimBase[i]
        const edgeWave =
          Math.sin(bx * 0.44 + t * 0.72 + p * 7.5) * 0.62 +
          Math.sin(bx * 0.18 - p * 3.0) * 0.35
        arrTop[i + 2] = edgeWave + 0.08
      }
      posTop.needsUpdate = true

      ribbon1.position.y = lerp(-0.5, 0.6, Math.sin(p * Math.PI))
      ribbon1.rotation.z = lerp(-0.11, 0.14, p) + Math.sin(t * 0.2) * 0.02
      ribbon1.rotation.x = -0.22 + Math.cos(p * Math.PI * 2) * 0.18

      // Ribbon 2 — serene upper gossamer counter-wave
      const pos2 = ribbonGeo2.attributes.position as THREE.BufferAttribute
      const arr2 = pos2.array as Float32Array
      for (let i = 0; i < arr2.length; i += 3) {
        const bx = ribbonBase2[i]
        const by = ribbonBase2[i + 1]
        arr2[i + 2] =
          Math.cos(bx * 0.38 - t * 0.6 + p * 6.0) * 0.48 +
          Math.sin(by * 0.8 + t * 0.45) * 0.16
      }
      pos2.needsUpdate = true
      ribbonGeo2.computeVertexNormals()
      ribbon2.position.y = lerp(2.1, -1.9, p)
      ribbon2.rotation.z = lerp(0.12, -0.1, p)

      // Orbiting Architectural Gold Halo Rings (glides gracefully left ↔ right as you scroll)
      haloGroup.position.x = Math.cos(p * Math.PI * 2.0) * 2.1
      haloGroup.position.y = Math.sin(p * Math.PI * 2.0) * 0.55
      haloGroup.scale.setScalar(0.9 + Math.sin(p * Math.PI) * 0.18)
      haloMeshes[0].rotation.z = t * 0.12 + p * Math.PI * 2
      haloMeshes[1].rotation.z = -t * 0.09 - p * Math.PI * 1.5
      haloMeshes[2].rotation.y = t * 0.08 + p * Math.PI * 1.8

      // Floating Faceted Temple Diamonds
      diamonds.forEach((d) => {
        d.mesh.position.y = d.baseY + Math.sin(t * d.speed + d.phase) * 0.28 + (0.5 - p) * 1.4
        d.mesh.rotation.y = t * 0.45 + d.phase + p * Math.PI * 2
        d.mesh.rotation.x = Math.sin(t * 0.3 + d.phase) * 0.25
      })

      // Ambient Zari Dust Drift
      dust.rotation.y = t * 0.02 + p * 0.6
      dust.position.y = (0.5 - p) * 1.8

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('resize', resize)
      renderer.dispose()
      ribbonGeo1.dispose()
      ribbonGeo2.dispose()
      trimGeo.dispose()
      diamondGeo.dispose()
      dustGeo.dispose()
      dotTex.dispose()
      haloMeshes.forEach((m) => m.geometry.dispose())
      goldMat.dispose()
      champagneMat.dispose()
      silkMainMat.dispose()
      silkSecondMat.dispose()
      dustMat.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  )
}
