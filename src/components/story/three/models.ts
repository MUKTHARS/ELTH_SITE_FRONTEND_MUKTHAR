import * as T from 'three'
import { RoundedBoxGeometry as RB } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { kit, M, canvasTex, paperTex, clamp, sst, lerp, PI, FONT, type Uni, type Kit } from './kit'
import { S } from '../store'

// One model per station of the MyElth story, in page order. All people,
// clinics and values are made up (synthetic), as the brief requires.
//
// Every builder returns { group, u, place:[x,y,scale], update(ctx) }.
// ctx.hold is the scroll progress inside the station (0..1).

export type Ctx = { dt: number; time: number; hold: number; hot: number; mx: number; my: number; pointer: T.Vector3 }
export type Model = {
  group: T.Group
  u: Uni
  place: [number, number, number]
  labels?: T.SpriteMaterial[]
  update: (c: Ctx) => void
}

const ease = (dt: number, k: number) => 1 - Math.exp(-dt * k)

// A text label that always faces the camera. Sprites are skipped when sampling particles.
function label(text: string, color = '#d5ecea', height = 0.26, weight = 600) {
  const fs = 64
  const probe = document.createElement('canvas').getContext('2d')
  let w = 400
  if (probe) { probe.font = `${weight} ${fs}px ${FONT}`; w = Math.ceil(probe.measureText(text).width) + 24 }
  const h = 96
  const tex = canvasTex(w, h, (c) => {
    c.font = `${weight} ${fs}px ${FONT}`
    c.fillStyle = color
    c.textBaseline = 'middle'
    c.fillText(text, 12, h / 2 + 2)
  })
  const mat = new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })
  const s = new T.Sprite(mat)
  s.scale.set((height * w) / h, height, 1)
  return s
}

function phoneBody(k: Kit, screen: T.Material, w = 2, h = 4.1) {
  const g = new T.Group()
  g.add(M(new RB(w, h, 0.22, 8, 0.11), k.metal))
  g.add(M(new T.PlaneGeometry(w * 0.92, h * 0.95), screen, [0, 0, 0.116]))
  for (const y of [0.9, 0.4]) g.add(M(new RB(0.05, 0.4, 0.08, 3, 0.02), k.metal, [w / 2 + 0.01, y * (h / 4.1), 0]))
  return g
}

// 0 · Hero: MyElth on a phone, with a notification arriving.
export function phone(): Model {
  const k = kit(), group = new T.Group(), root = new T.Group()
  group.add(root)
  const tex = canvasTex(400, 840, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 840)
    g.addColorStop(0, '#08403e'); g.addColorStop(1, '#031314')
    c.fillStyle = g; c.fillRect(0, 0, 400, 840)
    c.fillStyle = '#e6fbfa'; c.font = `700 40px ${FONT}`; c.fillText('MyElth', 32, 92)
    c.fillStyle = '#8fc9c5'; c.font = `500 22px ${FONT}`; c.fillText('Good evening, Arjun', 32, 128)
    const fam: [string, string][] = [['L', 'Amma'], ['R', 'Appa'], ['A', 'You'], ['M', 'Meera']]
    fam.forEach(([i, n], j) => {
      const x = 60 + j * 92
      c.fillStyle = j === 0 ? '#00cecb' : '#164947'; c.beginPath(); c.arc(x, 200, 32, 0, 7); c.fill()
      c.fillStyle = j === 0 ? '#032a29' : '#cfe7e5'; c.font = `700 26px ${FONT}`; c.textAlign = 'center'; c.fillText(i, x, 209)
      c.fillStyle = '#9fc9c6'; c.font = `500 18px ${FONT}`; c.fillText(n, x, 262); c.textAlign = 'left'
    })
    const cards: [string, string, string][] = [
      ['Prescription', 'Sunrise Family Clinic · today', '#0f3433'],
      ['Fasting glucose · 108 mg/dL', "Above the lab's range (70–100)", '#3a2a0c'],
      ['Reminder · 8:00 pm', 'Metformin 500 mg', '#0f3433'],
      ['Follow-up', 'Thu, 10:30 am', '#0f3433'],
    ]
    cards.forEach(([a, b, bg], j) => {
      const y = 310 + j * 122
      c.fillStyle = bg; c.beginPath(); c.roundRect(28, y, 344, 104, 20); c.fill()
      c.fillStyle = j === 1 ? '#ffc35a' : '#e6fbfa'; c.font = `600 23px ${FONT}`; c.fillText(a, 50, y + 44)
      c.fillStyle = j === 1 ? '#f0c98a' : '#94c2bf'; c.font = `500 19px ${FONT}`; c.fillText(b, 50, y + 76)
    })
  })
  const screen = k.basic({ map: tex })
  const body = phoneBody(k, screen)
  root.add(body)
  // notification bubble
  const note = new T.Group()
  note.add(M(new RB(2.1, 0.62, 0.08, 4, 0.08), k.dark))
  const ntex = canvasTex(680, 200, (c) => {
    c.fillStyle = '#00cecb'; c.beginPath(); c.arc(70, 100, 34, 0, 7); c.fill()
    c.fillStyle = '#e6fbfa'; c.font = `600 34px ${FONT}`; c.fillText('New prescription', 130, 88)
    c.fillStyle = '#94c2bf'; c.font = `500 28px ${FONT}`; c.fillText('Sunrise Family Clinic', 130, 132)
  })
  note.add(M(new T.PlaneGeometry(2, 0.59), k.basic({ map: ntex, transparent: true }), [0, 0, 0.045]))
  note.position.set(1.15, 1.55, 0.5)
  root.add(note)
  return {
    group, u: k.u, place: [2.1, -0.05, 0.95],
    update({ dt, time, hold, hot, mx, my }) {
      const e = ease(dt, 5)
      const turn = S.reduced ? 0 : 1 - sst(hold, 0, 0.3)
      root.rotation.y = lerp(root.rotation.y, -0.35 - turn * 1.6 + mx * 0.45, e)
      root.rotation.x = lerp(root.rotation.x, -0.06 - my * 0.25, e)
      root.rotation.z = 0.05
      root.position.y = Math.sin(time) * 0.05
      const pop = S.reduced ? 1 : sst(hold, 0.15, 0.4)
      note.scale.setScalar(Math.max(0.001, pop * (1 + hot * 0.04 * Math.sin(time * 5))))
      note.position.y = 1.55 + (1 - pop) * -0.6
    },
  }
}

// 1 · Everything from your visit: the prescription travels from the clinic to the phone.
export function visit(): Model {
  const k = kit(), group = new T.Group(), root = new T.Group()
  group.add(root)
  // the clinic
  const clinic = new T.Group(); clinic.position.set(-1.7, -0.55, -0.2); root.add(clinic)
  clinic.add(M(new RB(1.4, 1.1, 1.1, 3, 0.05), k.std({ color: 0x123132, metalness: 0.5, roughness: 0.5 }, 0.3), [0, 0, 0]))
  clinic.add(M(new T.ConeGeometry(1.05, 0.55, 4), k.metal, [0, 0.83, 0], [0, PI / 4, 0]))
  clinic.add(M(new T.BoxGeometry(0.36, 0.1, 0.04), k.hot, [0, 0.18, 0.57]), M(new T.BoxGeometry(0.1, 0.36, 0.04), k.hot, [0, 0.18, 0.57]))
  clinic.add(M(new T.BoxGeometry(0.34, 0.5, 0.04), k.dark, [0, -0.3, 0.57]))
  const sign = label('Sunrise Family Clinic', '#9fd8d4', 0.2); sign.position.set(0, -0.85, 0.7); clinic.add(sign)
  // the phone
  const scr = k.basic({ color: new T.Color(0.02, 0.12, 0.12) })
  const ph = phoneBody(k, scr, 0.9, 1.85); ph.position.set(1.75, 0.05, 0.2); ph.rotation.y = -0.35; root.add(ph)
  // the prescription
  const paper = new T.Group(); root.add(paper)
  const ptex = paperTex('Prescription', ['Lakshmi Rao · 58 · F', 'Metformin 500 mg', '  1-0-1 after food', 'Atorvastatin 10 mg', '  0-0-1', 'Review in 4 weeks', '', 'Signed by the doctor'], { sub: 'Sunrise Family Clinic, Mysuru' })
  paper.add(M(new T.BoxGeometry(1.1, 1.5, 0.02), [k.dark, k.dark, k.dark, k.dark, k.std({ map: ptex, emissiveMap: ptex, emissive: 0xffffff, emissiveIntensity: 0.5, roughness: 0.6 }), k.dark]))
  // the path it travels
  const from = new T.Vector3(-1.7, -0.1, 0.6), to = new T.Vector3(1.75, 0.05, 0.3)
  const curve = new T.QuadraticBezierCurve3(from, new T.Vector3(0, 1.9, 1.1), to)
  const trail = new T.Line(new T.BufferGeometry().setFromPoints(curve.getPoints(80)), k.line({ color: new T.Color(0.05, 1.4, 1.3), transparent: true, opacity: 0.7 }))
  root.add(trail)
  const lbl = [sign.material]
  return {
    group, u: k.u, place: [2, -0.1, 0.9], labels: lbl,
    update({ dt, time, hold, mx, my }) {
      const f = S.reduced ? 1 : sst(hold, 0.08, 0.72)
      curve.getPoint(f, paper.position)
      paper.scale.setScalar(lerp(1, 0.42, f))
      paper.rotation.set(0.1 * Math.sin(time), lerp(0.4, -0.35, f), lerp(-0.12, 0, f))
      trail.geometry.setDrawRange(0, Math.ceil(f * 81))
      const arrived = sst(f, 0.9, 1)
      scr.color.setRGB(0.02 + arrived * 0.05, 0.12 + arrived * 1.2, 0.12 + arrived * 1.15)
      const e = ease(dt, 4)
      root.rotation.y = lerp(root.rotation.y, 0.25 - hold * 0.4 + mx * 0.35, e)
      root.rotation.x = lerp(root.rotation.x, 0.16 - my * 0.12, e)
    },
  }
}

// 2 · Bring your old reports: scattered papers sort themselves onto one timeline.
export function reports(): Model {
  const k = kit(), group = new T.Group(), root = new T.Group()
  group.add(root)
  const sheets: [string, string, string[], number[]][] = [
    ['Lab report', 'Fasting glucose · Mar 2025', ['Glucose (fasting)  88', 'Range  70–100 mg/dL', 'HbA1c  6.0 %'], []],
    ['Discharge summary', 'City Hospital · Jun 2025', ['Admitted  2 days', 'Advised  review', 'Medicines  3'], []],
    ['Scan report', 'Ultrasound · Aug 2025', ['Abdomen', 'Findings recorded', 'by the radiologist'], []],
    ['Prescription', 'Sunrise Family Clinic · Oct 2025', ['Metformin 500 mg', '1-0-1 after food'], []],
    ['Lab report', 'Lipid profile · Dec 2025', ['Cholesterol  182', 'LDL  104', 'HDL  48'], []],
    ['Lab report', 'Fasting glucose · Feb 2026', ['Glucose (fasting)  108', 'Range  70–100 mg/dL'], [0]],
  ]
  const n = sheets.length
  const items = sheets.map(([t, s, l, m], i) => {
    const tex = paperTex(t, l, { sub: s, mark: m })
    const g = new T.Group()
    g.add(M(new T.BoxGeometry(1, 1.37, 0.02), [k.dark, k.dark, k.dark, k.dark, k.std({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.5, roughness: 0.6 }), k.dark]))
    root.add(g)
    const r = (x: number) => { const v = Math.sin((i + 1) * 12.9898 + x * 78.233) * 43758.5453; return v - Math.floor(v) }
    return {
      g,
      a: { p: new T.Vector3((r(1) - 0.5) * 3.2, (r(2) - 0.5) * 2.2 + 0.3, (r(3) - 0.5) * 1.6), r: new T.Euler((r(4) - 0.5) * 1.2, (r(5) - 0.5) * 1.6, (r(6) - 0.5) * 1.4) },
      b: { p: new T.Vector3(-2.1 + (i * 4.2) / (n - 1), 0.25 + Math.sin((i / (n - 1)) * PI) * 0.18, -Math.abs(i - (n - 1) / 2) * 0.12), r: new T.Euler(0, 0, 0) },
    }
  })
  // the timeline underneath
  const tl = new T.Group(); tl.position.y = -0.85; root.add(tl)
  const line = M(new T.BoxGeometry(4.6, 0.025, 0.025), k.hot); tl.add(line)
  const dots = items.map((_, i) => { const d = M(new T.SphereGeometry(0.07, 16, 12), i === n - 1 ? k.warm : k.hot, [-2.1 + (i * 4.2) / (n - 1), 0, 0]); tl.add(d); return d })
  const years = [label('2025', '#8fc9c5', 0.22), label('2026', '#8fc9c5', 0.22)]
  years[0].position.set(-2.1, -0.32, 0); years[1].position.set(2.1, -0.32, 0); years.forEach((y) => tl.add(y))
  const q = new T.Quaternion(), qa = new T.Quaternion(), qb = new T.Quaternion()
  return {
    group, u: k.u, place: [2.05, 0, 0.82], labels: years.map((y) => y.material),
    update({ dt, time, hold, mx, my }) {
      const f = S.reduced ? 1 : sst(hold, 0.1, 0.65)
      items.forEach((it, i) => {
        const fi = clamp(f * 1.4 - i * 0.08, 0, 1), s = fi * fi * (3 - 2 * fi)
        it.g.position.lerpVectors(it.a.p, it.b.p, s)
        it.g.position.y += (1 - s) * Math.sin(time * 0.8 + i) * 0.06
        qa.setFromEuler(it.a.r); qb.setFromEuler(it.b.r); q.slerpQuaternions(qa, qb, s); it.g.quaternion.copy(q)
        it.g.scale.setScalar(lerp(0.85, 0.62, s))
      })
      line.scale.x = Math.max(0.001, sst(f, 0.5, 1))
      dots.forEach((d, i) => d.scale.setScalar(Math.max(0.001, sst(f, 0.5 + i * 0.07, 0.6 + i * 0.07)) * (i === n - 1 ? 1 + Math.sin(time * 4) * 0.15 : 1)))
      const e = ease(dt, 4)
      root.rotation.y = lerp(root.rotation.y, -0.25 + mx * 0.3 + (1 - f) * 0.3, e)
      root.rotation.x = lerp(root.rotation.x, 0.1 - my * 0.12, e)
    },
  }
}

// 3 · Results against the lab's range: a line chart with the printed range as a band.
export function range(): Model {
  const k = kit(), group = new T.Group(), root = new T.Group()
  group.add(root)
  const vals = [88, 94, 97, 108, 99, 92], lo = 70, hi = 100
  const Y = (v: number) => (v - 92) * 0.075, X = (i: number) => -2 + i * 0.8
  const bandH = Y(hi) - Y(lo)
  const band = M(new T.BoxGeometry(4.6, bandH, 0.7), new T.MeshBasicMaterial({ color: 0x00cecb, transparent: true, opacity: 0.1, depthWrite: false, blending: T.AdditiveBlending }), [0, (Y(hi) + Y(lo)) / 2, 0])
  band.userData.noSample = true
  root.add(band)
  const edges = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(4.6, bandH, 0.7)), k.line({ color: new T.Color(0.05, 1.1, 1.05) }))
  edges.position.copy(band.position); root.add(edges)
  const base = M(new T.BoxGeometry(4.9, 0.04, 1), k.metal, [0, Y(lo) - 0.25, 0]); root.add(base)
  const pts = vals.map((v, i) => new T.Vector3(X(i), Y(v), 0))
  const curve = new T.CatmullRomCurve3(pts)
  const tube = new T.TubeGeometry(curve, 160, 0.03, 8)
  const tubeM = M(tube, k.hot); root.add(tubeM)
  const nodes = vals.map((v, i) => {
    const out = v < lo || v > hi
    const g = new T.Group(); g.position.copy(pts[i]); root.add(g)
    g.add(M(new T.SphereGeometry(out ? 0.12 : 0.08, 20, 14), out ? k.warm : k.hot))
    const ring = out ? M(new T.TorusGeometry(0.26, 0.014, 8, 48), k.warm) : null
    if (ring) g.add(ring)
    const stem = M(new T.CylinderGeometry(0.008, 0.008, pts[i].y - (Y(lo) - 0.25), 6), k.metal, [0, -(pts[i].y - (Y(lo) - 0.25)) / 2, 0]); g.add(stem)
    return { g, ring, out }
  })
  const rl = label("Lab's range 70–100 mg/dL", '#8fe3df', 0.2); rl.position.set(-1.2, Y(lo) + 0.18, 0.4); root.add(rl)
  const vl = label('108 · outside the range', '#ffc35a', 0.2); vl.position.set(X(3) + 0.15, Y(108) + 0.4, 0.2); root.add(vl)
  const tt = label('Fasting glucose, 2025–2026', '#d5ecea', 0.22); tt.position.set(0, Y(hi) + 1.15, 0); root.add(tt)
  const idx = tube.index
  const total = idx ? idx.count : 0
  return {
    group, u: k.u, place: [2, -0.1, 0.76], labels: [rl.material, vl.material, tt.material],
    update({ dt, time, hold, mx, my }) {
      const f = S.reduced ? 1 : sst(hold, 0.05, 0.6)
      tube.setDrawRange(0, Math.floor((f * total) / 3) * 3)
      nodes.forEach((n, i) => {
        const on = f >= i / (vals.length - 1) - 0.02 ? 1 : 0
        const s = lerp(n.g.scale.x, Math.max(0.001, on), ease(dt, 8)); n.g.scale.setScalar(s)
        if (n.ring) { n.ring.rotation.set(time * 0.8, time * 0.6, 0); n.ring.scale.setScalar(1 + Math.sin(time * 4) * 0.12) }
      })
      vl.material.opacity = sst(f, 0.6, 0.75) * (1 - k.u.D.value * 1.5)
      const e = ease(dt, 4)
      root.rotation.y = lerp(root.rotation.y, -0.45 + hold * 0.55 + mx * 0.3, e)
      root.rotation.x = lerp(root.rotation.x, 0.12 - my * 0.12, e)
    },
  }
}

// 4 · For the whole family: one record at the centre, each person linked to it.
export function family(): Model {
  const k = kit(), group = new T.Group(), root = new T.Group()
  group.add(root)
  const core = new T.Group(); root.add(core)
  core.add(M(new T.IcosahedronGeometry(0.42, 1), k.std({ color: 0x0c2c2c, metalness: 0.8, roughness: 0.25, flatShading: true }, 0.6)))
  core.add(M(new T.TorusGeometry(0.62, 0.012, 8, 80), k.hot, [0, 0, 0], [PI / 2, 0, 0]))
  const people: [string, number, boolean][] = [['Amma', 1, true], ['Appa', 1.05, true], ['You', 1, true], ['Meera', 0.7, false]]
  const ring = new T.Group(); root.add(ring)
  const labels: T.SpriteMaterial[] = []
  const P = people.map(([name, s, adult], i) => {
    const a = (i / people.length) * PI * 2 + 0.4
    const g = new T.Group(); g.position.set(Math.cos(a) * 1.85, -0.15, Math.sin(a) * 1.85); ring.add(g)
    const skin = k.std({ color: 0x173c3c, metalness: 0.3, roughness: 0.55 }, 0.5)
    g.add(M(new T.CapsuleGeometry(0.24 * s, 0.38 * s, 6, 16), skin, [0, 0, 0]))
    g.add(M(new T.SphereGeometry(0.19 * s, 24, 16), skin, [0, 0.52 * s, 0]))
    const ok = adult ? M(new T.TorusGeometry(0.4 * s, 0.016, 8, 48), k.hot, [0, -0.5 * s, 0], [PI / 2, 0, 0]) : null
    if (ok) g.add(ok)
    const l = label(adult ? name : `${name} · child`, '#cfe7e5', 0.22); l.position.set(0, 0.98 * s, 0); g.add(l); labels.push(l.material)
    const lg = new T.BufferGeometry().setFromPoints([new T.Vector3(), g.position.clone()])
    const ln = new T.Line(lg, k.line({ color: new T.Color(0.05, 1.5, 1.4), transparent: true, opacity: 0 })); root.add(ln)
    return { g, ok, ln, w: 0 }
  })
  const tmp = new T.Vector3()
  return {
    group, u: k.u, place: [2.05, -0.1, 0.92], labels,
    update({ dt, time, hold, mx, my }) {
      ring.rotation.y += S.reduced ? 0 : dt * 0.12
      core.rotation.y = time * 0.3; core.rotation.x = Math.sin(time * 0.4) * 0.2
      P.forEach((p, i) => {
        const on = S.reduced || hold > 0.12 + i * 0.14 ? 1 : 0
        p.w = lerp(p.w, on, ease(dt, 5))
        p.g.getWorldPosition(tmp); root.worldToLocal(tmp)
        const a = p.ln.geometry.attributes.position as T.BufferAttribute
        a.setXYZ(1, tmp.x, tmp.y + 0.1, tmp.z); a.needsUpdate = true
        ;(p.ln.material as T.LineBasicMaterial).opacity = p.w * 0.9 * (1 - k.u.D.value)
        if (p.ok) p.ok.scale.setScalar(Math.max(0.001, sst(p.w, 0.5, 1)))
        p.g.position.y = -0.15 + Math.sin(time * 1.1 + i) * 0.05
      })
      const e = ease(dt, 4)
      root.rotation.x = lerp(root.rotation.x, 0.32 - my * 0.15, e)
      root.rotation.y = lerp(root.rotation.y, mx * 0.35, e)
    },
  }
}

// 5 · You decide who sees it: links to clinics light up only with permission, and every look is logged.
export function consent(): Model {
  const k = kit(), group = new T.Group(), root = new T.Group()
  group.add(root)
  const sh = new T.Shape()
  sh.moveTo(0, 1); sh.quadraticCurveTo(0.55, 0.78, 0.9, 0.82); sh.quadraticCurveTo(0.95, -0.35, 0, -1.05); sh.quadraticCurveTo(-0.95, -0.35, -0.9, 0.82); sh.quadraticCurveTo(-0.55, 0.78, 0, 1)
  const sg = new T.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 4, curveSegments: 24 }); sg.translate(0, 0, -0.11)
  root.add(M(sg, k.std({ color: 0x0f2f30, metalness: 0.85, roughness: 0.25 }, 0.5)))
  const lock = new T.Group(); lock.position.set(0, -0.05, 0.2); root.add(lock)
  lock.add(M(new RB(0.52, 0.42, 0.14, 3, 0.04), k.metal, [0, -0.08, 0]))
  lock.add(M(new T.TorusGeometry(0.17, 0.035, 10, 32, PI), k.metal, [0, 0.13, 0]))
  lock.add(M(new T.CylinderGeometry(0.045, 0.045, 0.02, 16), k.hot, [0, -0.06, 0.08], [PI / 2, 0, 0]))
  const clinics: [string, T.Vector3, number, number][] = [
    ['Your clinic', new T.Vector3(-2.2, 0.75, -0.2), -1, 2],
    ['Another clinic · shared', new T.Vector3(2.2, 0.75, -0.2), 0.3, 2],
    ['A specialist · withdrawn', new T.Vector3(0.1, -1.75, 0.2), 0.5, 0.82],
  ]
  const labels: T.SpriteMaterial[] = []
  const C = clinics.map(([name, p, on, off]) => {
    const g = new T.Group(); g.position.copy(p); root.add(g)
    g.add(M(new RB(0.62, 0.48, 0.5, 3, 0.04), k.std({ color: 0x123132, metalness: 0.5, roughness: 0.5 }, 0.3)))
    g.add(M(new T.ConeGeometry(0.5, 0.3, 4), k.metal, [0, 0.39, 0], [0, PI / 4, 0]))
    g.add(M(new T.BoxGeometry(0.2, 0.06, 0.02), k.hot, [0, 0.03, 0.26]), M(new T.BoxGeometry(0.06, 0.2, 0.02), k.hot, [0, 0.03, 0.26]))
    const l = label(name, '#cfe7e5', 0.2); l.position.set(0, -0.52, 0.3); g.add(l); labels.push(l.material)
    const curve = new T.QuadraticBezierCurve3(new T.Vector3(0, 0, 0.1), new T.Vector3(p.x * 0.5, p.y * 0.5 + 0.5, 0.6), p.clone())
    const mat = new T.MeshBasicMaterial({ color: new T.Color(0.05, 1.7, 1.6), transparent: true, opacity: 0, depthWrite: false })
    const tube = M(new T.TubeGeometry(curve, 60, 0.018, 6), mat); tube.userData.noSample = true; root.add(tube)
    const bead = M(new T.SphereGeometry(0.05, 12, 10), k.hot); bead.userData.noSample = true; root.add(bead)
    return { curve, mat, bead, on, off, w: 0 }
  })
  // the access log: one entry for every look
  const log = new T.Group(); log.position.set(1.25, -0.6, 0.1); root.add(log)
  const entries = [...Array(6)].map((_, i) => { const m = M(new RB(0.5, 0.07, 0.24, 2, 0.02), k.hot, [0, i * 0.11, 0]); log.add(m); return m })
  const ll = label('Access log', '#8fc9c5', 0.18); ll.position.set(0, -0.2, 0.2); log.add(ll); labels.push(ll.material)
  return {
    group, u: k.u, place: [2, 0.05, 0.85], labels,
    update({ dt, time, hold, mx, my }) {
      C.forEach((c, i) => {
        const want = S.reduced ? (c.off < 1 ? 0 : 1) : hold > c.on && hold < c.off ? 1 : 0
        c.w = lerp(c.w, want, ease(dt, 5))
        c.mat.opacity = c.w * 0.85 * (1 - k.u.D.value)
        c.curve.getPoint((time * 0.35 + i * 0.3) % 1, c.bead.position)
        c.bead.visible = c.w > 0.5
      })
      const seen = S.reduced ? 4 : Math.floor(sst(hold, 0.05, 0.9) * entries.length + 0.5)
      entries.forEach((m, i) => m.scale.setScalar(lerp(m.scale.x, i < seen ? 1 : 0.001, ease(dt, 8))))
      lock.rotation.y = Math.sin(time * 0.7) * 0.15
      const e = ease(dt, 4)
      root.rotation.y = lerp(root.rotation.y, -0.2 + hold * 0.4 + mx * 0.3, e)
      root.rotation.x = lerp(root.rotation.x, 0.08 - my * 0.12, e)
    },
  }
}

// 6 · Reminders that help: a clock, medicines orbiting it, and the follow-up date.
export function reminders(): Model {
  const k = kit(), group = new T.Group(), root = new T.Group()
  group.add(root)
  root.add(M(new T.CylinderGeometry(1.25, 1.25, 0.12, 64), k.std({ color: 0x0b2324, metalness: 0.7, roughness: 0.35 }, 0.3), [0, 0, -0.06], [PI / 2, 0, 0]))
  root.add(M(new T.TorusGeometry(1.3, 0.06, 12, 96), k.metal))
  root.add(M(new T.TorusGeometry(1.38, 0.012, 8, 96), k.hot))
  for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2; root.add(M(new T.BoxGeometry(0.04, i % 3 ? 0.1 : 0.2, 0.03), i % 3 ? k.metal : k.hot, [Math.sin(a) * 1.08, Math.cos(a) * 1.08, 0.04], [0, 0, -a])) }
  const hand = (len: number, w: number, m: T.Material) => { const g = new T.Group(); g.add(M(new T.BoxGeometry(w, len, 0.03), m, [0, len / 2 - 0.08, 0.06])); root.add(g); return g }
  const hr = hand(0.62, 0.07, k.metal), mn = hand(0.92, 0.045, k.metal), dot = M(new T.CylinderGeometry(0.07, 0.07, 0.06, 20), k.hot, [0, 0, 0.08], [PI / 2, 0, 0])
  root.add(dot)
  // medicines in orbit
  const orbit = new T.Group(); orbit.rotation.set(1.1, 0, 0.3); root.add(orbit)
  const caps = [...Array(6)].map((_, i) => {
    const g = new T.Group(); const a = (i / 6) * PI * 2
    g.position.set(Math.cos(a) * 2, 0, Math.sin(a) * 2); g.rotation.set(a, a * 0.7, PI / 2.3)
    g.add(M(new T.CapsuleGeometry(0.09, 0.14, 6, 14), i % 2 ? k.hot : k.std({ color: 0xe8f4f3, roughness: 0.4 }), [0, 0.07, 0]))
    g.add(M(new T.CapsuleGeometry(0.09, 0.14, 6, 14), k.metal, [0, -0.07, 0]))
    orbit.add(g); return g
  })
  // the follow-up date
  const cal = new T.Group(); cal.position.set(1.65, -1.05, 0.5); cal.rotation.y = -0.35; root.add(cal)
  const ctex = canvasTex(420, 420, (c) => {
    c.fillStyle = '#0d2223'; c.fillRect(0, 0, 420, 420)
    c.fillStyle = '#00cecb'; c.fillRect(0, 0, 420, 92)
    c.fillStyle = '#032a29'; c.font = `700 40px ${FONT}`; c.textAlign = 'center'; c.fillText('Follow-up', 210, 60)
    c.fillStyle = '#e6fbfa'; c.font = `800 150px ${FONT}`; c.fillText('12', 210, 260)
    c.fillStyle = '#94c2bf'; c.font = `500 34px ${FONT}`; c.fillText('Thu · 10:30 am', 210, 340)
  })
  cal.add(M(new RB(0.9, 0.9, 0.08, 3, 0.04), k.dark), M(new T.PlaneGeometry(0.84, 0.84), k.basic({ map: ctex }), [0, 0, 0.045]))
  const note = label('8:00 pm · Metformin 500 mg', '#e6fbfa', 0.22)
  note.position.set(-0.4, 1.75, 0.4); root.add(note)
  return {
    group, u: k.u, place: [2.15, 0, 0.85], labels: [note.material],
    update({ dt, hold, mx, my }) {
      const f = S.reduced ? 0.6 : hold
      mn.rotation.z = -f * PI * 8; hr.rotation.z = -(PI * 2 * (8 / 12)) * sst(f, 0, 1) - f * 0.6
      orbit.rotation.y += S.reduced ? 0 : dt * 0.35
      caps.forEach((c, i) => { c.rotation.x += S.reduced ? 0 : dt * (0.4 + i * 0.05) })
      const pop = S.reduced ? 1 : sst(hold, 0.45, 0.65)
      cal.scale.setScalar(Math.max(0.001, pop))
      note.material.opacity = sst(hold, 0.15, 0.3) * (1 - k.u.D.value * 1.5)
      const e = ease(dt, 4)
      root.rotation.y = lerp(root.rotation.y, -0.3 + mx * 0.35, e)
      root.rotation.x = lerp(root.rotation.x, 0.05 - my * 0.15, e)
    },
  }
}

// 7 · The close: every thread of the story wound into one record.
export function record(): Model {
  const k = kit(), group = new T.Group(), root = new T.Group()
  group.add(root)
  root.add(M(new T.SphereGeometry(0.55, 48, 32), k.std({ color: 0x0b2526, metalness: 0.9, roughness: 0.3 }, 0.7)))
  root.add(M(new T.IcosahedronGeometry(0.3, 1), k.hot))
  const pts: T.Vector3[] = []
  for (let i = 0; i <= 200; i++) { const t = i / 200, a = t * PI * 7, r = 0.75 + t * 1.5; pts.push(new T.Vector3(Math.cos(a) * r, (t - 0.5) * 2.2, Math.sin(a) * r)) }
  const helix = new T.CatmullRomCurve3(pts)
  root.add(M(new T.TubeGeometry(helix, 400, 0.02, 6), k.hot))
  const stops = [0.12, 0.3, 0.48, 0.66, 0.84, 0.97].map((t, i) => {
    const g = new T.Group(); helix.getPoint(t, g.position); root.add(g)
    g.add(M(new T.SphereGeometry(0.1, 16, 12), i === 2 ? k.warm : k.hot))
    const r = M(new T.TorusGeometry(0.22, 0.01, 6, 40), k.metal); g.add(r)
    return r
  })
  const rings = [1.9, 2.15].map((r, i) => { const q = M(new T.TorusGeometry(r, 0.009, 6, 140), k.hot, [0, 0, 0], [1.3 + i * 0.4, i * 0.5, 0]); group.add(q); return q })
  return {
    group, u: k.u, place: [2.1, 0, 0.9],
    update({ dt, time, hold, mx, my }) {
      root.rotation.y += S.reduced ? 0 : dt * 0.2
      root.rotation.x = -my * 0.25 + 0.15
      group.rotation.y = mx * 0.25
      root.scale.setScalar(lerp(1, 0.85, sst(hold, 0, 1)))
      stops.forEach((r) => { r.rotation.set(time * 0.8, time * 0.6, 0) })
      if (!S.reduced) rings.forEach((r, i) => { r.rotation.z += dt * (0.35 - i * 0.6) })
    },
  }
}

export const builders = [phone, visit, reports, range, family, consent, reminders, record]
