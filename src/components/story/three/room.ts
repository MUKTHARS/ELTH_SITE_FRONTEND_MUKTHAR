// The opening scene: a bright, white clinic consulting room by day, on a white
// background. Amma's folder of old reports lies on the doctor's desk next to
// Arjun's phone, with MyElth open. Scrolling flies the camera into the phone,
// and the reports drift into it on the way.
// Built from primitives and small canvas textures only, so it loads fast.
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { M, canvasTex, sst, lerp, PI, FONT, type V3 } from './kit'

const DESK = 0.76
export const SCREEN = { x: 0.42, y: DESK + 0.105, z: 0.12, w: 0.07, h: 0.148 }

const TEAL = 0x00a8a5

function paper(title: string, lines: number, accent = '#007c7a') {
  return canvasTex(256, 362, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h)
    c.fillStyle = accent; c.fillRect(0, 0, w, 34)
    c.fillStyle = '#fff'; c.font = `700 17px ${FONT}`; c.fillText(title, 14, 23)
    for (let i = 0; i < lines; i++) { c.fillStyle = i % 4 === 0 ? '#3d4a4a' : '#a3abaa'; c.fillRect(16, 58 + i * 21, i % 4 === 0 ? 130 : 180 + ((i * 53) % 40), i % 4 === 0 ? 7 : 5) }
  })
}

export function drawMyElthScreen(c: CanvasRenderingContext2D, w: number, h: number) {
  const g = c.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, '#08403e'); g.addColorStop(1, '#031314')
  c.fillStyle = g; c.fillRect(0, 0, w, h)
  const s = w / 400
  c.fillStyle = '#e6fbfa'; c.font = `700 ${44 * s}px ${FONT}`; c.fillText('MyElth', 32 * s, 110 * s)
  c.fillStyle = '#8fc9c5'; c.font = `500 ${22 * s}px ${FONT}`; c.fillText("Your family's health, in one place", 32 * s, 146 * s)
  for (let j = 0; j < 4; j++) {
    const y = (210 + j * 130) * s
    c.fillStyle = j === 1 ? '#3a2a0c' : '#0f3433'; c.beginPath(); c.roundRect(28 * s, y, 344 * s, 108 * s, 20 * s); c.fill()
    c.fillStyle = j === 1 ? '#ffc35a' : '#cfe7e5'; c.fillRect(52 * s, y + 34 * s, 190 * s, 14 * s)
    c.fillStyle = '#6fa3a0'; c.fillRect(52 * s, y + 64 * s, 250 * s, 10 * s)
  }
}

export function buildRoom(opts: { shadows: boolean }) {
  const root = new T.Group()
  const tick: ((t: number, p: number) => void)[] = []
  const std = (color: number, roughness = 0.8, metalness = 0, more: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...more })
  const add = (geo: T.BufferGeometry, mat: T.Material, p: V3, r?: V3, to: T.Object3D = root) => {
    const m = M(geo, mat, p, r)
    m.castShadow = m.receiveShadow = opts.shadows && !(mat instanceof T.MeshBasicMaterial)
    to.add(m)
    return m
  }
  const box = (w: number, h: number, d: number, mat: T.Material, p: V3, r?: V3, to?: T.Object3D) => add(new T.BoxGeometry(w, h, d), mat, p, r, to)
  const rbox = (w: number, h: number, d: number, rad: number, mat: T.Material, p: V3, r?: V3, to?: T.Object3D) => add(new RoundedBoxGeometry(w, h, d, 3, Math.min(rad, w / 2.01, h / 2.01, d / 2.01)), mat, p, r, to)
  const cyl = (a: number, b: number, h: number, mat: T.Material, p: V3, r?: V3, to?: T.Object3D, n = 24) => add(new T.CylinderGeometry(a, b, h, n), mat, p, r, to)
  const group = (p: V3, ry = 0) => { const g = new T.Group(); g.position.set(...p); g.rotation.y = ry; root.add(g); return g }
  const flat = (w: number, h: number, fn: (c: CanvasRenderingContext2D, w: number, h: number) => void) => new T.MeshStandardMaterial({ map: canvasTex(w, h, fn), roughness: 0.9 })

  // shared materials: everything white, with a little teal
  const white = std(0xf7f8f8, 0.85), wall = std(0xeef2f2, 0.95), trim = std(0xd5dcdc, 0.7)
  const teal = std(TEAL, 0.6), tealSoft = std(0xbfe9e7, 0.9), steel = std(0xc9d0d2, 0.3, 0.8), wood = std(0xd9c6a5, 0.6), ink = std(0x2a3434, 0.5)

  // Shell: an open-topped cutaway, so the first shot looks down into it like a diorama
  const Z = -1.3, X = 2.75
  box(5.6, 3, 0.1, wall, [0, 1.4, Z - 0.05]); box(0.1, 3, 2.9, wall, [-X, 1.4, 0.1]); box(0.1, 3, 2.9, wall, [X, 1.4, 0.1])
  box(5.6, 0.1, 0.03, trim, [0, 0.05, Z + 0.015]); box(0.03, 0.1, 2.9, trim, [-X + 0.065, 0.05, 0.1]); box(0.03, 0.1, 2.9, trim, [X - 0.065, 0.05, 0.1])
  const floorTex = canvasTex(512, 280, (c, w, h) => { c.fillStyle = '#dfe5e5'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ccd4d4'; c.lineWidth = 2; for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke() } for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke() } })
  box(5.6, 0.1, 3.1, new T.MeshStandardMaterial({ map: floorTex, roughness: 0.6 }), [0, -0.05, 0.2])

  // Window on the back wall: a bright day, trees outside
  const win = group([-1.15, 1.65, Z + 0.01])
  add(new T.PlaneGeometry(1.3, 1.1), new T.MeshBasicMaterial({ toneMapped: false, map: canvasTex(390, 330, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#bfe6f7'); g.addColorStop(1, '#eaf7fb'); c.fillStyle = g; c.fillRect(0, 0, w, h)
    c.fillStyle = '#ffffff'; for (const [x, y, r] of [[80, 70, 26], [110, 62, 32], [145, 72, 24], [280, 110, 20], [305, 102, 26]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill() }
    for (const [x, r, col] of [[40, 70, '#7fbf7a'], [120, 60, '#94cc8c'], [230, 80, '#7ab875'], [340, 66, '#8cc785']] as [number, number, string][]) { c.fillStyle = '#8a6a4a'; c.fillRect(x - 5, h - 70, 10, 70); c.fillStyle = col; c.beginPath(); c.arc(x, h - 70 - r * 0.6, r, 0, 7); c.fill() }
  }) }), [0, 0, 0], undefined, win)
  for (const x of [-0.67, 0, 0.67]) box(x ? 0.05 : 0.03, 1.2, 0.05, white, [x, 0, 0.02], undefined, win)
  for (const y of [-0.57, 0.57]) box(1.4, 0.05, y < 0 ? 0.14 : 0.05, white, [0, y, 0.02], undefined, win)

  // The clinic's sign, a wall clock and an eye chart
  const sign = group([1.15, 2.1, Z + 0.01])
  rbox(1.3, 0.34, 0.03, 0.04, white, [0, 0, 0], undefined, sign)
  add(new T.PlaneGeometry(1.24, 0.28), new T.MeshBasicMaterial({ toneMapped: false, map: canvasTex(496, 112, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#00a8a5'; c.fillRect(30, 40, 52, 16); c.fillRect(48, 22, 16, 52)
    c.fillStyle = '#1f2a2a'; c.font = `700 34px ${FONT}`; c.fillText('Sunrise Family Clinic', 104, h / 2 + 12)
  }) }), [0, 0, 0.017], undefined, sign)
  const clk = group([0.15, 2.15, Z + 0.01])
  cyl(0.17, 0.17, 0.03, white, [0, 0, 0.015], [PI / 2, 0, 0], clk, 40)
  add(new T.TorusGeometry(0.17, 0.012, 8, 40), teal, [0, 0, 0.03], undefined, clk)
  const hand = (len: number, w: number) => { const g = new T.Group(); g.position.z = 0.034; clk.add(g); box(w, len, 0.005, ink, [0, len / 2 - 0.015, 0], undefined, g); return g }
  const hh = hand(0.09, 0.012), mh = hand(0.13, 0.008)
  tick.push((t) => { mh.rotation.z = -(25 / 60) * PI * 2 - t * 0.02; hh.rotation.z = -(10.4 / 12) * PI * 2 - t * 0.002 })
  add(new T.PlaneGeometry(0.42, 0.6), flat(168, 240, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f2a2a'; c.textAlign = 'center'
    ;['E', 'F P', 'T O Z', 'L P E D', 'P E C F D', 'E D F C Z P'].forEach((r, i) => { c.font = `700 ${46 - i * 7}px ${FONT}`; c.fillText(r, w / 2, 44 + i * 34) })
  }), [-X + 0.06, 1.6, 0.85], [0, PI / 2, 0])

  // Examination bed along the left wall, with a curtain on a rail
  const bed = group([-2.05, 0, -0.35])
  rbox(0.7, 0.08, 1.85, 0.03, steel, [0, 0.62, 0], undefined, bed)
  for (const x of [-0.3, 0.3]) for (const z of [-0.85, 0.85]) cyl(0.025, 0.025, 0.6, steel, [x, 0.3, z], undefined, bed)
  rbox(0.66, 0.1, 1.8, 0.04, tealSoft, [0, 0.71, 0], undefined, bed)
  rbox(0.5, 0.09, 0.3, 0.04, white, [0, 0.8, -0.72], [0.15, 0, 0], bed)
  rbox(0.6, 0.012, 0.9, 0.006, white, [0, 0.765, 0.35], undefined, bed)
  rbox(0.4, 0.18, 0.3, 0.03, steel, [0.55, 0.09, 0.6], undefined, bed)
  cyl(0.012, 0.012, 2.2, steel, [-1.3, 2.2, 0.05], [PI / 2, 0, 0])
  const cg = new T.PlaneGeometry(0.9, 1.7, 30, 1), cp = cg.attributes.position as T.BufferAttribute
  for (let i = 0; i < cp.count; i++) cp.setZ(i, Math.sin(cp.getX(i) * 22) * 0.04)
  cg.computeVertexNormals()
  add(cg, new T.MeshStandardMaterial({ color: 0xcdeeee, roughness: 0.95, side: T.DoubleSide }), [-1.3, 1.32, 0.55], [0, PI / 2, 0])

  // Medicine cabinet on the right wall
  const cab = group([X - 0.25, 0, -0.75], -PI / 2)
  rbox(1, 1.85, 0.4, 0.02, white, [0, 0.925, 0], undefined, cab)
  box(0.92, 0.85, 0.01, new T.MeshStandardMaterial({ color: 0xdff4f7, roughness: 0.1, transparent: true, opacity: 0.45 }), [0, 1.35, 0.205], undefined, cab)
  for (let s = 0; s < 2; s++) for (let i = 0; i < 6; i++) cyl(0.035, 0.035, 0.12 + (i % 3) * 0.03, std([0xf2f2f2, TEAL, 0xf2c25a, 0xe8e8e8][(i + s) % 4], 0.4), [-0.34 + i * 0.135, 1.03 + s * 0.4 + 0.06, 0.08], undefined, cab)
  box(0.96, 0.02, 0.36, trim, [0, 1.38, 0], undefined, cab)
  const disp = group([X - 0.06, 1.25, 0.6], -PI / 2)
  rbox(0.12, 0.22, 0.08, 0.02, white, [0, 0, 0.04], undefined, disp); cyl(0.012, 0.012, 0.05, teal, [0, -0.13, 0.06], undefined, disp)

  // Doctor's desk and chairs
  const desk = group([0.25, 0, -0.35])
  rbox(1.7, 0.04, 0.82, 0.015, wood, [0, DESK - 0.02, 0], undefined, desk)
  rbox(0.5, DESK - 0.04, 0.78, 0.02, white, [-0.58, (DESK - 0.04) / 2, 0], undefined, desk)
  for (let i = 0; i < 3; i++) box(0.4, 0.004, 0.01, trim, [-0.58, 0.18 + i * 0.22, 0.395], undefined, desk)
  for (const z of [-0.35, 0.35]) box(0.04, DESK - 0.04, 0.04, white, [0.8, (DESK - 0.04) / 2, z], undefined, desk)
  const chair = (p: V3, ry: number, seat: T.Material, high: boolean) => {
    const g = group(p, ry)
    rbox(0.48, 0.07, 0.46, 0.03, seat, [0, 0.47, 0], undefined, g)
    rbox(0.46, high ? 0.6 : 0.42, 0.06, 0.03, seat, [0, high ? 0.82 : 0.72, -0.22], undefined, g)
    if (high) { cyl(0.03, 0.03, 0.4, steel, [0, 0.24, 0], undefined, g); for (let i = 0; i < 5; i++) { const a = (i / 5) * PI * 2; box(0.03, 0.025, 0.28, steel, [Math.sin(a) * 0.14, 0.04, Math.cos(a) * 0.14], [0, a, 0], g) } }
    else for (const x of [-0.2, 0.2]) for (const z of [-0.18, 0.18]) cyl(0.015, 0.015, 0.45, steel, [x, 0.225, z], undefined, g)
  }
  chair([0.25, 0, -1.0], 0, teal, true)
  chair([-0.4, 0, 0.42], PI + 0.25, tealSoft, false)
  chair([1.1, 0, 0.4], PI - 0.35, tealSoft, false)

  // On the desk: the doctor's monitor, a stethoscope, a BP machine, a pen cup
  const mon = group([-0.05, DESK, -0.55], 0.5)
  rbox(0.6, 0.38, 0.03, 0.015, white, [0, 0.33, 0], undefined, mon)
  add(new T.PlaneGeometry(0.56, 0.34), new T.MeshBasicMaterial({ toneMapped: false, map: canvasTex(280, 170, (c, w, h) => {
    c.fillStyle = '#f5f8f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#00a8a5'; c.fillRect(0, 0, w, 20)
    c.fillStyle = '#ffffff'; c.font = `700 12px ${FONT}`; c.fillText('ElthDoc', 8, 14)
    for (let i = 0; i < 6; i++) { c.fillStyle = i ? '#c5d0d0' : '#2a3434'; c.fillRect(14, 36 + i * 20, i ? 150 : 110, i ? 6 : 9) }
    c.strokeStyle = '#00a8a5'; c.lineWidth = 2; c.beginPath(); for (let x = 0; x < 80; x += 4) c.lineTo(185 + x, 120 - Math.sin(x / 9) * 18 - x * 0.3); c.stroke()
  }) }), [0, 0.33, -0.016], [0, PI, 0], mon)
  box(0.04, 0.16, 0.04, white, [0, 0.08, 0.03], undefined, mon); rbox(0.22, 0.015, 0.16, 0.005, white, [0, 0.008, 0.03], undefined, mon)
  const st = group([0.75, DESK + 0.012, -0.45], 0.4)
  add(new T.TorusGeometry(0.11, 0.009, 8, 40, PI * 1.6), ink, [0, 0, 0], [PI / 2, 0, 0], st)
  cyl(0.03, 0.03, 0.02, steel, [0.12, 0.005, 0.06], undefined, st)
  const bp = group([0.72, DESK, -0.12], -0.3)
  rbox(0.2, 0.07, 0.14, 0.02, white, [0, 0.035, 0], undefined, bp)
  add(new T.PlaneGeometry(0.1, 0.05), new T.MeshBasicMaterial({ color: 0xbfe9e7, toneMapped: false }), [0, 0.071, 0], [-PI / 2, 0, 0], bp)
  cyl(0.035, 0.03, 0.1, teal, [-0.62, DESK + 0.05, -0.62])
  for (let i = 0; i < 3; i++) cyl(0.004, 0.004, 0.14, [ink, teal, ink][i], [-0.62 + (i - 1) * 0.012, DESK + 0.12, -0.62], [0.15 * (i - 1), 0, 0.1])

  // Amma's folder of old reports, spread out on the desk
  const docs: { m: T.Mesh; from: T.Vector3; r: T.Euler }[] = []
  const sheet = (title: string, n: number, p: V3, ry: number, acc?: string) => {
    const m = add(new T.BoxGeometry(0.21, 0.0015, 0.297), white, p, [0, ry, 0])
    m.material = [white, white, new T.MeshStandardMaterial({ map: paper(title, n, acc), roughness: 0.9 }), white, white, white]
    docs.push({ m, from: m.position.clone(), r: m.rotation.clone() })
  }
  add(new T.BoxGeometry(0.25, 0.01, 0.33), std(0x7fc6e8, 0.3, 0, { transparent: true, opacity: 0.6 }), [-0.15, DESK + 0.005, 0.02], [0, 0.25, 0])
  sheet('LAB REPORT', 12, [-0.2, DESK + 0.012, -0.08], 0.3)
  sheet('PRESCRIPTION', 9, [0.02, DESK + 0.014, -0.18], -0.45, '#7a2f3a')
  sheet('DISCHARGE', 14, [-0.38, DESK + 0.016, -0.25], 1.1, '#24506a')
  sheet('LAB REPORT', 10, [0.18, DESK + 0.012, 0.0], -0.2)
  sheet('SCAN', 8, [-0.05, DESK + 0.018, 0.04], 0.6, '#3d4a4a')
  // a medicine strip
  const strip = group([0.62, DESK, 0.15], 0.4)
  box(0.13, 0.004, 0.065, std(0xd6dbde, 0.25, 0.9), [0, 0.002, 0], undefined, strip)
  for (let i = 0; i < 8; i++) add(new T.SphereGeometry(0.009, 10, 6, 0, PI * 2, 0, PI / 2), std(0xe2e6e8, 0.2, 0.6), [-0.045 + (i % 4) * 0.03, 0.004, i < 4 ? -0.015 : 0.015], undefined, strip)

  // Arjun's phone on a small stand, with MyElth open
  const phone = group([SCREEN.x, 0, SCREEN.z])
  rbox(0.11, 0.012, 0.07, 0.004, white, [0, DESK + 0.006, -0.02], undefined, phone)
  box(0.012, 0.1, 0.05, white, [0, DESK + 0.055, -0.04], [-0.25, 0, 0], phone)
  rbox(SCREEN.w + 0.008, SCREEN.h + 0.014, 0.008, 0.008, std(0x1d2324, 0.3, 0.6), [0, SCREEN.y, -0.005], undefined, phone)
  add(new T.PlaneGeometry(SCREEN.w, SCREEN.h), new T.MeshBasicMaterial({ map: canvasTex(300, 634, drawMyElthScreen), toneMapped: false }), [0, SCREEN.y, 0], undefined, phone)

  // A plant in the corner
  const pot = group([2.25, 0, 1.0])
  cyl(0.17, 0.13, 0.32, white, [0, 0.16, 0], undefined, pot)
  const leaf = std(0x5aa85f, 0.6), leaf2 = std(0x7cc47a, 0.6)
  for (let i = 0; i < 18; i++) { const a = i * 2.4, l = add(new T.SphereGeometry(0.07, 8, 6), i % 2 ? leaf : leaf2, [Math.cos(a) * (0.06 + (i % 4) * 0.03), 0.42 + (i % 5) * 0.07, Math.sin(a) * (0.06 + (i % 4) * 0.03)], [0, -a, 0.5], pot); l.scale.set(0.55, 1.4, 0.3) }

  // Light: a bright day. Sky light from above, sun through the window, a soft fill from the front.
  root.add(new T.HemisphereLight(0xffffff, 0xc9d3d3, 1.1))
  const sun = new T.DirectionalLight(0xfff4e2, 2.2)
  sun.position.set(-2.2, 4.5, 3.2); sun.target.position.set(0, 0.5, -0.3)
  if (opts.shadows) {
    sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02
    const sc = sun.shadow.camera; sc.left = -3.2; sc.right = 3.2; sc.top = 3; sc.bottom = -3; sc.near = 0.5; sc.far = 12
  }
  root.add(sun, sun.target)
  const fill = new T.DirectionalLight(0xe8fbfa, 0.6); fill.position.set(3, 2, 4); root.add(fill)

  // As the camera closes in, the reports lift off the desk and drift into the phone.
  const tgt = new T.Vector3(SCREEN.x, SCREEN.y, SCREEN.z + 0.01)
  tick.push((_t, p) => {
    // done before the camera's close-up, so nothing crowds the screen
    const f = sst(p, 0.22, 0.6)
    docs.forEach((d, i) => {
      const k = Math.max(0, Math.min(1, f * 1.3 - i * 0.06))
      d.m.position.lerpVectors(d.from, tgt, k * k)
      d.m.position.y += Math.sin(k * PI) * 0.3
      d.m.position.z -= k * 0.03
      d.m.rotation.set(lerp(d.r.x, -PI / 2 + 0.3, k), d.r.y + k * 2, d.r.z)
      const s = 1 - sst(k, 0.35, 0.95)
      d.m.scale.setScalar(Math.max(0.001, s))
      d.m.visible = s > 0.01
    })
  })

  return { root, update: (t: number, p: number) => tick.forEach((f) => f(t, p)) }
}

// White all round, with the faintest teal at the edges
export function roomBackground() {
  return canvasTex(256, 256, (x) => {
    const g = x.createRadialGradient(128, 115, 0, 128, 128, 180)
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.6, '#fbfdfd'); g.addColorStop(1, '#eaf3f3')
    x.fillStyle = g; x.fillRect(0, 0, 256, 256)
  })
}
