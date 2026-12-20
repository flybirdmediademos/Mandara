import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../../lib/utils'

interface MandaraWorld3DProps {
  /** Normalized scroll progress across the homepage: 0..1 */
  progressRef: React.MutableRefObject<number>
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function createBokehTexture(): THREE.CanvasTexture {
  const size = 64
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255, 240, 200, 1)')
  g.addColorStop(0.32, 'rgba(218, 185, 118, 0.72)')
  g.addColorStop(1, 'rgba(218, 185, 118, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(c)
}

/**
 * Keeps EVERY original Mandara portrait fully visible inside its 3D frame —
 * zero stretching, zero chopped heads, zero landscape cropping!
 */
function applyCoverTopUV(tex: THREE.Texture, frameW: number, frameH: number) {
  const img = tex.image as HTMLImageElement | undefined
  if (!img || !img.width || !img.height) return
  const imgAspect = img.width / img.height
  const frameAspect = frameW / frameH
  if (imgAspect > frameAspect) {
    const scaleX = frameAspect / imgAspect
    tex.repeat.set(scaleX, 1)
    tex.offset.set((1 - scaleX) / 2, 0)
  } else {
    const scaleY = imgAspect / frameAspect
    tex.repeat.set(1, scaleY)
    // Anchor right near top so faces & borders are ALWAYS preserved
    tex.offset.set(0, Math.min(1 - scaleY, (1 - scaleY) * 0.92))
  }
  tex.needsUpdate = true
}

function createPlaqueTexture(title: string, subtitle: string): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 128
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#1b070e'
  ctx.fillRect(0, 0, c.width, c.height)
  ctx.strokeStyle = 'rgba(207, 168, 98, 0.68)'
  ctx.lineWidth = 3
  ctx.strokeRect(8, 8, c.width - 16, c.height - 16)
  ctx.fillStyle = '#f2e4c8'
  ctx.font = '500 32px "Tiro Telugu", "Nirmala UI", Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText(title, c.width / 2, 56)
  ctx.fillStyle = '#bfa16a'
  ctx.font = '400 18px system-ui, sans-serif'
  ctx.fillText(subtitle, c.width / 2, 94)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * MandaraWorld3D — Clean, Museum-Aligned 3D Mandara Palace:
 * - Zero distorted / flying / cropped horizontal images!
 * - Stop 01: Centered 3D Mandara Logo Medallion + orbiting gold halo rings + blooming Mandara flowers
 * - Stop 02: Fluted Temple Archway + full upright Kanchipuram & Bridal frames
 * - Stop 03: Clean 4-across gallery of FULL upright portrait Mandara banners (head-to-toe!)
 * - Stop 04: Circular 3D Royal Colonnade of 6 FULL portrait Collections
 * - Stop 05: Symmetrical Exhibition Aisle of 6 FULL portrait real Mandara sarees with plaques
 * - Stop 06: Heritage Sanctuary — stepped dais, 6 blooming 3D Mandara flowers, Manasa & Ramya portrait
 * - Stop 07: Grand elevated 3D pullback finale
 */
export const MandaraWorld3D: React.FC<MandaraWorld3DProps> = ({ progressRef }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced = prefersReducedMotion()

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08

    const scene = new THREE.Scene()
    const fogColor = new THREE.Color('#21060f')
    scene.background = fogColor
    scene.fog = new THREE.FogExp2('#21060f', 0.022)

    const camera = new THREE.PerspectiveCamera(46, 1, 0.2, 160)
    camera.position.set(0, 1.5, 10.6)

    // Balanced lighting
    scene.add(new THREE.HemisphereLight('#fff2da', '#2a0b15', 1.18))
    const key = new THREE.DirectionalLight('#f4dcb0', 1.9)
    key.position.set(6, 14, 10)
    scene.add(key)
    const rim = new THREE.DirectionalLight('#c99d56', 1.25)
    rim.position.set(-8, 6, -24)
    scene.add(rim)
    const followLight = new THREE.PointLight('#ffe2af', 1.35, 22, 2.0)
    scene.add(followLight)

    const loader = new THREE.TextureLoader()
    const loadCoverTex = (url: string, w: number, h: number) => {
      const tex = loader.load(url, (loaded) => applyCoverTopUV(loaded, w, h))
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 4
      return tex
    }

    // Shared materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#cca45d',
      metalness: 0.85,
      roughness: 0.28,
      emissive: '#34230b',
      emissiveIntensity: 0.16,
    })
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: '#7f5e36',
      metalness: 0.72,
      roughness: 0.4,
    })
    const ivoryStoneMat = new THREE.MeshStandardMaterial({
      color: '#ebe0cb',
      roughness: 0.68,
      metalness: 0.05,
    })
    const velvetFloorMat = new THREE.MeshStandardMaterial({
      color: '#250912',
      roughness: 0.84,
      metalness: 0.06,
    })
    const runnerMat = new THREE.MeshStandardMaterial({
      color: '#3b0f1e',
      roughness: 0.86,
      metalness: 0.04,
    })
    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#34101d',
      roughness: 0.58,
      metalness: 0.12,
    })
    const frameBackMat = new THREE.MeshStandardMaterial({
      color: '#19060c',
      roughness: 0.8,
    })
    const stemMat = new THREE.MeshStandardMaterial({
      color: '#365842',
      roughness: 0.7,
      metalness: 0.05,
    })
    const petalCrimsonMat = new THREE.MeshStandardMaterial({
      color: '#9c2d45',
      roughness: 0.48,
      metalness: 0.04,
      side: THREE.DoubleSide,
      emissive: '#3a0d19',
      emissiveIntensity: 0.22,
    })
    const petalRoseMat = new THREE.MeshStandardMaterial({
      color: '#d48692',
      roughness: 0.44,
      metalness: 0.04,
      side: THREE.DoubleSide,
      emissive: '#471a25',
      emissiveIntensity: 0.18,
    })
    const petalIvoryMat = new THREE.MeshStandardMaterial({
      color: '#f2dccb',
      roughness: 0.45,
      metalness: 0.04,
      side: THREE.DoubleSide,
      emissive: '#38251a',
      emissiveIntensity: 0.14,
    })
    const pollenMat = new THREE.MeshBasicMaterial({ color: '#f5d282' })

    // Sculpted 3D Mandara petal geometry
    const petalShape = new THREE.Shape()
    petalShape.moveTo(0, 0)
    petalShape.bezierCurveTo(0.28, 0.18, 0.34, 0.58, 0, 0.76)
    petalShape.bezierCurveTo(-0.34, 0.58, -0.28, 0.18, 0, 0)
    const flowerPetalGeo = new THREE.ExtrudeGeometry(petalShape, {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    })
    const pArr = flowerPetalGeo.attributes.position.array as Float32Array
    for (let i = 0; i < pArr.length; i += 3) {
      pArr[i + 2] += Math.sin(pArr[i + 1] * 2.2) * 0.09
    }
    flowerPetalGeo.computeVertexNormals()

    // Velvet matte floor & golden runner
    const floorGeo = new THREE.PlaneGeometry(110, 150)
    const floor = new THREE.Mesh(floorGeo, velvetFloorMat)
    floor.rotation.x = -Math.PI / 2
    floor.position.set(0, -2.5, -42)
    scene.add(floor)

    const runner = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.04, 108), runnerMat)
    runner.position.set(0, -2.47, -38)
    scene.add(runner)

    const railGeo = new THREE.BoxGeometry(0.06, 0.06, 108)
    const railL = new THREE.Mesh(railGeo, goldMat)
    railL.position.set(-1.42, -2.46, -38)
    const railR = new THREE.Mesh(railGeo, goldMat)
    railR.position.set(1.42, -2.46, -38)
    scene.add(railL, railR)

    const inlayGeo = new THREE.BoxGeometry(2.84, 0.045, 0.045)
    for (let z = 6; z >= -86; z -= 4.5) {
      const strip = new THREE.Mesh(inlayGeo, bronzeMat)
      strip.position.set(0, -2.46, z)
      scene.add(strip)
    }

    // ---------- HELPERS ----------
    const createFramedPanel = (
      imgUrl: string,
      w: number,
      h: number,
      depth = 0.14,
      plaque?: { title: string; subtitle: string }
    ): THREE.Group => {
      const grp = new THREE.Group()
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, h + 0.2, depth), goldMat))
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, h + 0.06, depth + 0.02), frameBackMat))
      const picMat = new THREE.MeshStandardMaterial({
        map: loadCoverTex(imgUrl, w, h),
        roughness: 0.48,
        metalness: 0.04,
      })
      const front = new THREE.Mesh(new THREE.PlaneGeometry(w, h), picMat)
      front.position.z = depth / 2 + 0.015
      const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), picMat)
      back.position.z = -(depth / 2 + 0.015)
      back.rotation.y = Math.PI
      grp.add(front, back)

      if (plaque) {
        const pGeo = new THREE.PlaneGeometry(w * 0.94, w * 0.235)
        const pMat = new THREE.MeshBasicMaterial({
          map: createPlaqueTexture(plaque.title, plaque.subtitle),
        })
        const pMesh = new THREE.Mesh(pGeo, pMat)
        pMesh.position.set(0, -(h / 2 + 0.42), depth / 2 + 0.02)
        grp.add(pMesh)
      }
      return grp
    }

    const createTemplePillar = (height = 7.2): THREE.Group => {
      const g = new THREE.Group()
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.52, 1.1), ivoryStoneMat)
      base.position.y = 0.26
      const baseGold = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.12, 1.22), goldMat)
      baseGold.position.y = 0.56
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.42, height - 1.45, 16),
        ivoryStoneMat
      )
      shaft.position.y = 0.62 + (height - 1.45) / 2
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.045, 8, 28), goldMat)
      r1.rotation.x = Math.PI / 2
      r1.position.y = height * 0.42
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.045, 8, 28), goldMat)
      r2.rotation.x = Math.PI / 2
      r2.position.y = height * 0.72
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.42, 1.08), ivoryStoneMat)
      cap.position.y = height - 0.52
      const capGold = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.16, 1.26), goldMat)
      capGold.position.y = height - 0.2
      g.add(base, baseGold, shaft, r1, r2, cap, capGold)
      return g
    }

    const flowerHeads: { head: THREE.Group; phase: number }[] = []
    const createMandaraFlower = (
      scale = 1,
      outerMat: THREE.Material = petalCrimsonMat,
      innerMat: THREE.Material = petalRoseMat
    ): THREE.Group => {
      const g = new THREE.Group()
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.12, 20), goldMat)
      foot.position.y = 0.06
      const urn = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.18, 0.32, 20), bronzeMat)
      urn.position.y = 0.28
      const rimRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.032, 10, 24), goldMat)
      rimRing.rotation.x = Math.PI / 2
      rimRing.position.y = 0.44

      const leaves = new THREE.Group()
      leaves.position.y = 0.44
      for (let i = 0; i < 6; i++) {
        const leaf = new THREE.Mesh(flowerPetalGeo, stemMat)
        leaf.scale.set(0.62, 0.65, 1)
        const a = (i / 6) * Math.PI * 2 + 0.25
        leaf.rotation.order = 'YXZ'
        leaf.rotation.y = a
        leaf.rotation.x = 1.28
        leaves.add(leaf)
      }

      const head = new THREE.Group()
      head.position.y = 0.56
      for (let i = 0; i < 5; i++) {
        const p = new THREE.Mesh(flowerPetalGeo, outerMat)
        p.scale.set(0.88, 0.88, 1)
        const a = (i / 5) * Math.PI * 2
        p.rotation.order = 'YXZ'
        p.rotation.y = a
        p.rotation.x = 0.96
        head.add(p)
      }
      for (let i = 0; i < 5; i++) {
        const p = new THREE.Mesh(flowerPetalGeo, innerMat)
        p.scale.set(0.62, 0.62, 1)
        const a = (i / 5) * Math.PI * 2 + Math.PI / 5
        p.rotation.order = 'YXZ'
        p.rotation.y = a
        p.rotation.x = 0.62
        head.add(p)
      }

      const stamenStem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.038, 0.34, 10), goldMat)
      stamenStem.position.y = 0.2
      const stamenTip = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), pollenMat)
      stamenTip.position.y = 0.38
      head.add(stamenStem, stamenTip)

      for (let b = 0; b < 5; b++) {
        const ang = (b / 5) * Math.PI * 2
        const bud = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), pollenMat)
        bud.position.set(Math.cos(ang) * 0.14, 0.22, Math.sin(ang) * 0.14)
        head.add(bud)
      }

      g.add(foot, urn, rimRing, leaves, head)
      g.scale.setScalar(scale)
      flowerHeads.push({ head, phase: Math.random() * Math.PI * 2 })
      return g
    }

    // =========================================================================
    // ZONE 1 (Z = 0): Pure Centered 3D Mandara Logo Medallion + Flowers
    // =========================================================================
    const zone1 = new THREE.Group()
    zone1.position.set(1.75, -1.82, 0.8)

    const p1 = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.42, 1.45), plinthMat)
    p1.position.y = 0.21
    const p1Gold = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.07, 1.54), goldMat)
    p1Gold.position.y = 0.44
    const p2 = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.46, 1.15), ivoryStoneMat)
    p2.position.y = 0.7
    const p2Gold = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.06, 1.22), goldMat)
    p2Gold.position.y = 0.95

    const heroLogoTex = loader.load('/images/brand/mandara-mark.png')
    heroLogoTex.colorSpace = THREE.SRGBColorSpace
    const heroMedalGroup = new THREE.Group()
    heroMedalGroup.position.set(0, 3.05, 0)

    const coinRim = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.075, 16, 72), goldMat)
    const coinBody = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.38, 0.12, 64), goldMat)
    coinBody.rotation.x = Math.PI / 2

    const faceIvoryMat = new THREE.MeshBasicMaterial({ color: '#FAF5EB' })
    const faceLogoMat = new THREE.MeshBasicMaterial({ map: heroLogoTex, transparent: true })

    const frontDisc = new THREE.Mesh(new THREE.CircleGeometry(1.32, 64), faceIvoryMat)
    frontDisc.position.z = 0.068
    const frontLogo = new THREE.Mesh(new THREE.CircleGeometry(1.16, 64), faceLogoMat)
    frontLogo.position.z = 0.076

    const backDisc = new THREE.Mesh(new THREE.CircleGeometry(1.32, 64), faceIvoryMat)
    backDisc.position.z = -0.068
    backDisc.rotation.y = Math.PI
    const backLogo = new THREE.Mesh(new THREE.CircleGeometry(1.16, 64), faceLogoMat)
    backLogo.position.z = -0.076
    backLogo.rotation.y = Math.PI

    heroMedalGroup.add(coinBody, coinRim, frontDisc, frontLogo, backDisc, backLogo)

    const heroPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(2.3, 0.575),
      new THREE.MeshBasicMaterial({
        map: createPlaqueTexture('మందార', 'KANCHIPURAM · EST. 2026'),
      })
    )
    heroPlaque.position.set(0, 0.7, 0.6)

    const z1Halo1 = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.02, 12, 96), goldMat)
    z1Halo1.position.set(0, 3.05, -0.35)
    const z1Halo2 = new THREE.Mesh(new THREE.TorusGeometry(2.18, 0.013, 12, 96), bronzeMat)
    z1Halo2.position.set(0, 3.05, -0.55)
    z1Halo2.rotation.x = 0.45

    const z1FlL = createMandaraFlower(1.05, petalCrimsonMat, petalIvoryMat)
    z1FlL.position.set(-1.95, 0, 0.45)
    const z1FlR = createMandaraFlower(1.05, petalRoseMat, petalIvoryMat)
    z1FlR.position.set(1.95, 0, 0.45)

    zone1.add(p1, p1Gold, p2, p2Gold, heroPlaque, heroMedalGroup, z1Halo1, z1Halo2, z1FlL, z1FlR)
    scene.add(zone1)

    // =========================================================================
    // ZONE 2 (Z = -9.5): Symmetrical Temple Archway — closer so zero gap after Logo!
    // =========================================================================
    const zone2 = new THREE.Group()
    zone2.position.set(0, -2.5, -9.5)
    zone2.visible = false

    const pillarL = createTemplePillar(7.2)
    pillarL.position.set(-3.9, 0, 0)
    const pillarR = createTemplePillar(7.2)
    pillarR.position.set(3.9, 0, 0)

    const lintel = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.68, 1.3), ivoryStoneMat)
    lintel.position.set(0, 7.25, 0)
    const lintelGold = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.14, 1.44), goldMat)
    lintelGold.position.set(0, 7.66, 0)
    const crownArch = new THREE.Mesh(new THREE.TorusGeometry(3.9, 0.12, 12, 64, Math.PI), goldMat)
    crownArch.position.set(0, 7.05, 0.22)

    const z2SideL = createFramedPanel('/images/banners/banner-1.jpg', 1.85, 2.75, 0.12, {
      title: 'కంచిపట్టు',
      subtitle: 'KANCHIPURAM SILK',
    })
    z2SideL.position.set(-5.6, 3.1, 0.4)
    z2SideL.rotation.y = 0.2
    const z2SideR = createFramedPanel('/images/banners/banner-3.jpg', 1.85, 2.75, 0.12, {
      title: 'వధువు పట్టు',
      subtitle: 'BRIDAL COUTURE',
    })
    z2SideR.position.set(5.6, 3.1, 0.4)
    z2SideR.rotation.y = -0.2

    const fl2L = createMandaraFlower(1.15, petalCrimsonMat, petalRoseMat)
    fl2L.position.set(-2.65, 0, 0.78)
    const fl2R = createMandaraFlower(1.15, petalCrimsonMat, petalIvoryMat)
    fl2R.position.set(2.65, 0, 0.78)

    zone2.add(pillarL, pillarR, lintel, lintelGold, crownArch, z2SideL, z2SideR, fl2L, fl2R)
    scene.add(zone2)

    // =========================================================================
    // ZONE 3 (Z = -29): Clean Upright 4-Across FULL Portrait Gallery!
    // (Exact 2:3 vertical portrait ratio — zero warping, zero head-chopping!)
    // =========================================================================
    const zone3 = new THREE.Group()
    zone3.visible = false
    scene.add(zone3)

    const bannerSpecs = [
      { img: '/images/banners/banner-1.jpg', title: 'కంచిపట్టు', sub: 'KANCHIPURAM', x: -3.55, z: -31.5, ry: 0.14 },
      { img: '/images/banners/banner-2.jpg', title: 'పండుగ చీరలు', sub: 'DEEPAM EDIT', x: -1.18, z: -32.2, ry: 0.05 },
      { img: '/images/banners/banner-3.jpg', title: 'వధువు పట్టు', sub: 'BRIDAL COUTURE', x: 1.18, z: -32.2, ry: -0.05 },
      { img: '/images/banners/banner-4.jpg', title: 'చేనేత చీరలు', sub: 'HANDLOOM', x: 3.55, z: -31.5, ry: -0.14 },
    ]
    const bannerPanels: { grp: THREE.Group; targetX: number; targetRy: number }[] = []
    bannerSpecs.forEach((b) => {
      const grp = createFramedPanel(b.img, 1.8, 2.7, 0.13, {
        title: b.title,
        subtitle: b.sub,
      })
      grp.position.set(0, -5.0, b.z)
      grp.rotation.y = 0
      zone3.add(grp)
      bannerPanels.push({ grp, targetX: b.x, targetRy: b.ry })
    })

    // =========================================================================
    // ZONE 4 (Z = -45): Neat Circular 3D Collection Colonnade (6 Full Portraits)
    // =========================================================================
    const zone4 = new THREE.Group()
    zone4.position.set(0, -2.5, -45)
    zone4.visible = false

    const ringFloor = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 7.2, 0.26, 48), plinthMat)
    ringFloor.position.y = 0.13
    const ringFloorGold = new THREE.Mesh(new THREE.TorusGeometry(6.82, 0.045, 10, 64), goldMat)
    ringFloorGold.rotation.x = Math.PI / 2
    ringFloorGold.position.y = 0.27
    zone4.add(ringFloor, ringFloorGold)

    const colItems = [
      { img: '/images/collections/kanchipuram.jpg', title: 'కంచిపట్టు', sub: 'KANCHIPURAM' },
      { img: '/images/collections/bridal.jpg', title: 'వధువు పట్టు', sub: 'BRIDAL COUTURE' },
      { img: '/images/collections/wedding.jpg', title: 'వివాహ చీరలు', sub: 'WEDDING' },
      { img: '/images/collections/festival.jpg', title: 'పండుగ చీరలు', sub: 'FESTIVAL EDIT' },
      { img: '/images/collections/handloom.jpg', title: 'చేనేత చీరలు', sub: 'HANDLOOM' },
      { img: '/images/collections/daily-wear.jpg', title: 'రోజువారీ చీరలు', sub: 'DAILY WEAR' },
    ]
    const colPanels: { wrap: THREE.Group; angle: number }[] = []
    colItems.forEach((col, i) => {
      const angle = (i / colItems.length) * Math.PI * 2 + Math.PI / 6
      const wrap = new THREE.Group()
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.62, 0.72), ivoryStoneMat)
      plinth.position.y = 0.31
      const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 0.78), goldMat)
      goldTrim.position.y = 0.64
      const panel = createFramedPanel(col.img, 1.85, 2.55, 0.13, {
        title: col.title,
        subtitle: col.sub,
      })
      panel.position.y = 2.6
      wrap.add(plinth, goldTrim, panel)
      wrap.position.set(0, -4.5, 0)
      zone4.add(wrap)
      colPanels.push({ wrap, angle })
    })
    scene.add(zone4)

    // =========================================================================
    // ZONE 5 (Z = -56..-67): Symmetrical 3D Product Exhibition Bays (Full Portraits!)
    // =========================================================================
    const zone5 = new THREE.Group()
    zone5.visible = false
    scene.add(zone5)

    const prodItems = [
      { img: '/images/uploads/turquoise-1.jpg', title: 'రోజువారీ చీరలు', sub: 'TURQUOISE & OLIVE · ₹5,000', side: -1, z: -56 },
      { img: '/images/uploads/rose-pink-1.jpg', title: 'కంచిపట్టు', sub: 'ROSE PINK GOLD · ₹5,000', side: 1, z: -56 },
      { img: '/images/uploads/indigo-1.jpg', title: 'చేనేత చీరలు', sub: 'INDIGO KALAMKARI · ₹5,000', side: -1, z: -61.5 },
      { img: '/images/uploads/copper-maroon-1.jpg', title: 'కంచిపట్టు', sub: 'COPPER MAROON · ₹3,000', side: 1, z: -61.5 },
      { img: '/images/uploads/ivory-bloom-1.jpg', title: 'పండుగ చీరలు', sub: 'IVORY BLOOM · ₹4,000', side: -1, z: -67 },
      { img: '/images/uploads/charcoal-1.jpg', title: 'చేనేత చీరలు', sub: 'MIDNIGHT CHARCOAL · ₹2,000', side: 1, z: -67 },
    ]
    const prodGroups: { grp: THREE.Group; targetX: number; side: number }[] = []
    prodItems.forEach((item) => {
      const grp = new THREE.Group()
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.55, 0.88), plinthMat)
      plinth.position.y = 0.275
      const cap = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 0.96), goldMat)
      cap.position.y = 0.58
      const slab = createFramedPanel(item.img, 1.95, 2.7, 0.14, {
        title: item.title,
        subtitle: item.sub,
      })
      slab.position.y = 2.65
      grp.add(plinth, cap, slab)
      grp.position.set(0, -7.8, item.z)
      grp.rotation.y = 0
      zone5.add(grp)
      prodGroups.push({ grp, targetX: item.side * 3.15, side: item.side })
    })

    // =========================================================================
    // ZONE 6 (Z = -78): Heritage Sanctuary — Stepped Dais + Mandara Blossoms
    // =========================================================================
    const zone6 = new THREE.Group()
    zone6.position.set(0, -2.5, -78)
    zone6.visible = false

    const step1 = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.6, 0.36, 48), plinthMat)
    step1.position.y = 0.18
    const step2 = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.1, 0.38, 48), ivoryStoneMat)
    step2.position.y = 0.55
    const step3 = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.75, 0.38, 48), plinthMat)
    step3.position.y = 0.93

    const sanctHalo = new THREE.Mesh(new THREE.TorusGeometry(3.9, 0.08, 12, 72), goldMat)
    sanctHalo.position.set(0, 3.8, -0.7)
    const sanctHaloOuter = new THREE.Mesh(new THREE.TorusGeometry(4.55, 0.04, 10, 72), bronzeMat)
    sanctHaloOuter.position.set(0, 3.8, -0.9)

    const weaverPanel = createFramedPanel('/images/brand/about-hero.png', 2.9, 3.85, 0.18, {
      title: 'మానస & రమ్య',
      subtitle: 'BUSINESS PARTNERS · EST. JULY 2026',
    })
    weaverPanel.position.set(0, 3.7, -0.35)

    const logoTex = loader.load('/images/brand/mandara-mark.png')
    logoTex.colorSpace = THREE.SRGBColorSpace
    const sealGroup = new THREE.Group()
    const sealBg = new THREE.Mesh(
      new THREE.CircleGeometry(0.66, 48),
      new THREE.MeshBasicMaterial({ color: '#FAF5EB' })
    )
    const sealImg = new THREE.Mesh(
      new THREE.CircleGeometry(0.6, 48),
      new THREE.MeshBasicMaterial({ map: logoTex, transparent: true })
    )
    sealImg.position.z = 0.01
    const sealRim = new THREE.Mesh(new THREE.TorusGeometry(0.67, 0.045, 10, 48), goldMat)
    sealGroup.add(sealBg, sealImg, sealRim)
    sealGroup.position.set(0, 6.75, -0.2)

    const sanctFlowers: [number, number, number, number, THREE.Material, THREE.Material][] = [
      [-3.15, 0.74, 1.3, 1.25, petalCrimsonMat, petalRoseMat],
      [3.15, 0.74, 1.3, 1.25, petalCrimsonMat, petalIvoryMat],
      [-2.05, 1.12, 1.95, 1.05, petalRoseMat, petalIvoryMat],
      [2.05, 1.12, 1.95, 1.05, petalRoseMat, petalIvoryMat],
      [-4.1, 0.36, 0.3, 0.95, petalCrimsonMat, petalRoseMat],
      [4.1, 0.36, 0.3, 0.95, petalCrimsonMat, petalIvoryMat],
    ]
    sanctFlowers.forEach(([x, y, z, sc, om, im]) => {
      const f = createMandaraFlower(sc, om, im)
      f.position.set(x, y, z)
      zone6.add(f)
    })

    zone6.add(step1, step2, step3, sanctHalo, sanctHaloOuter, weaverPanel, sealGroup)
    scene.add(zone6)

    // Soft floating Mandara petals
    const petalDrifters: { mesh: THREE.Mesh; baseX: number; baseY: number; phase: number; speed: number }[] = []
    for (let i = 0; i < 36; i++) {
      const mat = i % 3 === 0 ? petalIvoryMat : i % 2 === 0 ? petalRoseMat : petalCrimsonMat
      const pMesh = new THREE.Mesh(flowerPetalGeo, mat)
      pMesh.scale.setScalar(0.22 + (i % 4) * 0.05)
      const bx = (Math.random() - 0.5) * 14
      const by = Math.random() * 6.5 - 0.5
      const bz = 5 - Math.random() * 90
      pMesh.position.set(bx, by, bz)
      scene.add(pMesh)
      petalDrifters.push({
        mesh: pMesh,
        baseX: bx,
        baseY: by,
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.45,
      })
    }

    // Soft circular bokeh golden dust motes
    const MOTE_COUNT = 220
    const motePos = new Float32Array(MOTE_COUNT * 3)
    for (let i = 0; i < MOTE_COUNT; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 22
      motePos[i * 3 + 1] = Math.random() * 10 - 1.5
      motePos[i * 3 + 2] = 10 - Math.random() * 98
    }
    const moteGeo = new THREE.BufferGeometry()
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3))
    const bokehTex = createBokehTexture()
    const moteMat = new THREE.PointsMaterial({
      map: bokehTex,
      color: '#f5e2ba',
      size: 0.18,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const motes = new THREE.Points(moteGeo, moteMat)
    scene.add(motes)

    // Pointer parallax
    let mx = 0
    let my = 0
    const onPointer = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1
      my = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    // Track responsive mobile viewport inside the animation loop too
    let isMobile = window.innerWidth < 768

    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      isMobile = w < 768
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.fov = isMobile ? 60 : 46

      if (isMobile) {
        // Mobile portrait: lift & scale every 3D zone neatly into the upper 60%
        // so the crisp Telugu label sits cleanly below with ZERO overlap!
        zone1.position.set(0, -0.55, 0.8)
        zone1.scale.setScalar(0.68)

        zone2.scale.setScalar(0.46)
        zone2.position.set(0, -0.8, -9.5)

        zone4.scale.setScalar(0.58)
        zone4.position.set(0, -0.9, -45)

        zone6.scale.setScalar(0.56)
        zone6.position.set(0, -0.55, -78)
      } else {
        zone1.position.set(1.75, -1.82, 0.8)
        zone1.scale.setScalar(0.9)

        zone2.scale.setScalar(1)
        zone2.position.set(0, -2.5, -9.5)

        zone4.scale.setScalar(1)
        zone4.position.set(0, -2.5, -45)

        zone6.scale.setScalar(1)
        zone6.position.set(0, -2.5, -78)
      }
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const skyStops = [
      { p: 0.0, c: new THREE.Color('#21060f') },
      { p: 0.25, c: new THREE.Color('#2b0a15') },
      { p: 0.45, c: new THREE.Color('#13241d') },
      { p: 0.66, c: new THREE.Color('#241911') },
      { p: 0.85, c: new THREE.Color('#280813') },
      { p: 1.0, c: new THREE.Color('#17040a') },
    ]
    const tmpCol = new THREE.Color()

    let pSmooth = 0
    const clock = new THREE.Clock()
    let rafId = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      pSmooth = lerp(pSmooth, progressRef.current, reduced ? 1 : 0.068)
      const p = pSmooth

      // Atmosphere shift
      let sA = skyStops[0]
      let sB = skyStops[skyStops.length - 1]
      for (let i = 0; i < skyStops.length - 1; i++) {
        if (p >= skyStops[i].p && p <= skyStops[i + 1].p) {
          sA = skyStops[i]
          sB = skyStops[i + 1]
          break
        }
      }
      const lt = clamp01((p - sA.p) / Math.max(0.0001, sB.p - sA.p))
      tmpCol.copy(sA.c).lerp(sB.c, lt)
      scene.background = tmpCol
      ;(scene.fog as THREE.FogExp2).color.copy(tmpCol)

      // Smooth aligned camera rail (mobile zooms slightly back & looks cleanly lower for bottom label space)
      let camZ = lerp(isMobile ? 11.2 : 9.4, -69.5, clamp01(p / 0.86))
      let camY = (isMobile ? 1.55 : 1.35) + Math.sin(p * Math.PI * 2) * 0.2
      let camX = isMobile ? 0 : mx * 0.36
      let lookX = isMobile ? 0 : mx * 0.12
      let lookY = isMobile ? 0.35 : 0.9 - my * 0.16
      let lookZ = camZ - 11.5

      const fin = smooth(0.86, 1.0, p)
      if (fin > 0) {
        camZ = lerp(camZ, isMobile ? -61.5 : -62.5, fin)
        camY = lerp(camY, isMobile ? 2.8 : 3.8, fin)
        camX = lerp(camX, Math.sin(t * 0.22) * (isMobile ? 0.4 : 1.1), fin)
        lookZ = lerp(lookZ, -78, fin)
        lookY = lerp(lookY, isMobile ? 0.85 : 1.8, fin)
      }

      camera.position.set(camX, isMobile ? camY : camY - my * 0.16, camZ)
      camera.lookAt(lookX, lookY, lookZ)
      followLight.position.set(camX, camY + 3.2, camZ - 3.0)

      // Subtle living breeze on every Mandara flower
      flowerHeads.forEach(({ head, phase }) => {
        head.rotation.z = Math.sin(t * 0.9 + phase) * 0.05
        head.rotation.x = Math.cos(t * 0.7 + phase) * 0.04
      })

      // Drifting petals
      petalDrifters.forEach((pd) => {
        pd.mesh.position.x = pd.baseX + Math.sin(t * pd.speed + pd.phase) * 0.55
        pd.mesh.position.y = pd.baseY + Math.cos(t * pd.speed * 0.8 + pd.phase) * 0.35
        pd.mesh.rotation.x = t * 0.45 + pd.phase
        pd.mesh.rotation.y = t * 0.35 + pd.phase
      })

      // Zone 1 — Pure clean 3D Mandara Logo Medallion
      zone1.visible = p < 0.22
      z1Halo1.rotation.z = t * 0.14
      z1Halo2.rotation.z = -t * 0.1
      heroMedalGroup.position.y = 3.05 + Math.sin(t * 0.75) * 0.08
      heroMedalGroup.rotation.y = Math.sin(t * 0.45) * 0.28 + p * Math.PI * 1.4

      // Zone 2 — Temple Archway + Side sarees bloom cleanly OUT from CENTER (x = 0)
      zone2.visible = p > 0.01 && p < 0.36
      if (zone2.visible) {
        const gL = smooth(0.015, 0.11, p)
        const gR = smooth(0.025, 0.12, p)
        const gTop = smooth(0.045, 0.135, p)
        const gSide = smooth(0.035, 0.125, p)
        const sideX = isMobile ? 2.15 : 5.6
        pillarL.position.y = lerp(-8, 0, gL)
        pillarR.position.y = lerp(-8, 0, gR)
        lintel.position.y = lerp(13, 7.25, gTop)
        lintelGold.position.y = lerp(13.4, 7.66, gTop)
        crownArch.position.y = lerp(14, 7.05, gTop)
        z2SideL.position.set(lerp(0, -sideX, gSide), lerp(-3.5, 3.1, gSide), isMobile ? 0.6 : 0.4)
        z2SideR.position.set(lerp(0, sideX, gSide), lerp(-3.5, 3.1, gSide), isMobile ? 0.6 : 0.4)
        z2SideL.rotation.y = lerp(0, isMobile ? 0.1 : 0.2, gSide)
        z2SideR.rotation.y = lerp(0, isMobile ? -0.1 : -0.2, gSide)
        z2SideL.scale.setScalar(Math.max(0.001, gSide))
        z2SideR.scale.setScalar(Math.max(0.001, gSide))
        fl2L.scale.setScalar(Math.max(0.001, gL * 1.15))
        fl2R.scale.setScalar(Math.max(0.001, gR * 1.15))
      }

      // Zone 3 — Desktop: 4-across gallery | Mobile: clean centered 2×2 Royal Gallery Grid!
      zone3.visible = p > 0.14 && p < 0.48
      if (zone3.visible) {
        const rise = smooth(0.16, 0.26, p)
        const mobileSlots: [number, number][] = [
          [-1.08, 3.05],
          [1.08, 3.05],
          [-1.08, -0.05],
          [1.08, -0.05],
        ]
        bannerPanels.forEach(({ grp, targetX, targetRy }, idx) => {
          const distZ = camZ - grp.position.z
          if (isMobile) {
            const [mxSlot, mySlot] = mobileSlots[idx]
            grp.position.x = lerp(0, mxSlot, rise)
            grp.position.y = lerp(-1.5, mySlot, rise)
            grp.rotation.y = 0
            const safeScale = distZ < 8.5 ? Math.max(0.4, clamp01((distZ - 2.0) / 6.5)) : 1
            grp.scale.setScalar(Math.max(0.001, rise * safeScale * 0.86))
          } else {
            grp.position.x = lerp(0, targetX, rise)
            grp.position.y = lerp(-2.6, 0.75, rise)
            grp.rotation.y = lerp(0, targetRy, rise)
            const safeScale = distZ < 7.8 ? Math.max(0.5, clamp01((distZ - 2.0) / 5.8)) : 1
            grp.scale.setScalar(Math.max(0.001, rise * safeScale))
          }
        })
      }

      // Zone 4 — Circular 3D Collection Colonnade blooms ABOVE the floor (zero floor-clipping!)
      zone4.visible = p > 0.30 && p < 0.68
      if (zone4.visible) {
        zone4.rotation.y = (p - 0.48) * Math.PI * 1.35
        colPanels.forEach(({ wrap, angle }, i) => {
          const rise = smooth(0.32 + i * 0.02, 0.45 + i * 0.02, p)
          const rad = lerp(0, 5.15, rise)
          wrap.position.set(Math.sin(angle) * rad, 0.28, Math.cos(angle) * rad)
          wrap.lookAt(0, 2.1, 0)
          wrap.scale.setScalar(Math.max(0.001, rise))
        })
      }

      // Zone 5 — Symmetrical Exhibition Product Bays (cleanly fits inside mobile width!)
      zone5.visible = p > 0.48 && p < 0.76
      if (zone5.visible) {
        const exit5 = 1 - smooth(0.71, 0.76, p)
        prodGroups.forEach(({ grp, targetX, side }, i) => {
          const rise = smooth(0.50 + Math.floor(i / 2) * 0.04, 0.62 + Math.floor(i / 2) * 0.04, p)
          const mxTarget = isMobile ? side * 1.38 : targetX
          grp.position.x = lerp(0, mxTarget, rise)
          grp.position.y = lerp(isMobile ? -3.0 : -6.2, isMobile ? -0.9 : -2.5, rise)
          grp.rotation.y = lerp(0, side * (isMobile ? -0.1 : -0.24), rise)
          grp.scale.setScalar(Math.max(0.001, rise * exit5 * (isMobile ? 0.62 : 1)))
        })
      }

      // Zone 6 — Business Partners Spotlight (Manasa & Ramya), smoothly steps back for Finale "LAUNCHING SOON"
      zone6.visible = p > 0.71
      if (zone6.visible) {
        const sr = smooth(0.74, 0.85, p)
        const finaleExit = 1 - smooth(0.87, 0.94, p)
        const offsetX = isMobile ? 0 : -1.4
        step1.position.y = lerp(-1.2, 0.18, smooth(0.72, 0.79, p))
        step2.position.y = lerp(-1.2, 0.55, smooth(0.73, 0.81, p))
        step3.position.y = lerp(-1.2, 0.93, smooth(0.74, 0.83, p))
        weaverPanel.position.set(offsetX, 3.55, -0.35)
        weaverPanel.scale.setScalar(Math.max(0.001, sr * finaleExit))
        sanctHalo.position.x = lerp(offsetX, 0, 1 - finaleExit)
        sanctHaloOuter.position.x = lerp(offsetX, 0, 1 - finaleExit)
        sealGroup.position.x = lerp(offsetX, 0, 1 - finaleExit)
        sanctHalo.scale.setScalar(Math.max(0.001, sr))
        sanctHalo.rotation.z = t * 0.08
        sanctHaloOuter.scale.setScalar(Math.max(0.001, smooth(0.77, 0.9, p)))
        sanctHaloOuter.rotation.z = -t * 0.06
        // Gently tuck logo seal out of the way in Finale so the big swinging LAUNCHING SOON tag reads cleanly!
        sealGroup.scale.setScalar(Math.max(0.001, smooth(0.8, 0.9, p) * finaleExit))
        sealGroup.position.y = 6.6 + Math.sin(t * 0.8) * 0.08
      }

      motes.rotation.y = Math.sin(t * 0.04) * 0.05
      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('resize', resize)
      renderer.dispose()
      floorGeo.dispose()
      railGeo.dispose()
      inlayGeo.dispose()
      flowerPetalGeo.dispose()
      moteGeo.dispose()
      bokehTex.dispose()
    }
  }, [progressRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] h-full w-full"
    />
  )
}
