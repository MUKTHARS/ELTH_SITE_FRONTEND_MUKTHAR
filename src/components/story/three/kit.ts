import * as T from 'three'

export const clamp = T.MathUtils.clamp
export const sst = T.MathUtils.smoothstep
export const lerp = T.MathUtils.lerp
export const PI = Math.PI

export type V3 = [number, number, number]
export type Uni = { D: { value: number }; X: { value: number } }

export function M(g: T.BufferGeometry, m: T.Material | T.Material[], p: V3 = [0, 0, 0], r: V3 = [0, 0, 0]) {
  const x = new T.Mesh(g, m)
  x.position.set(...p)
  x.rotation.set(...r)
  return x
}

const NOISE = `
float dh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float dnz(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z);}
`

// Adds a glowing dissolve (uD 0..1) and an optional teal rim light to a built-in material.
export function patch<Mt extends T.Material>(mat: Mt, u: Uni, rim = 0): Mt {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uD = u.D
    s.vertexShader = 'varying vec3 vDp;\n' + s.vertexShader.replace('#include <project_vertex>', 'vDp=transformed;\n#include <project_vertex>')
    s.fragmentShader = `varying vec3 vDp;uniform float uD;${NOISE}` + s.fragmentShader
      .replace('void main() {', 'void main() {\nfloat dN=dnz(vDp*5.)*.7+dnz(vDp*15.)*.3;if(uD>.002&&dN<uD)discard;')
      .replace('#include <premultiplied_alpha_fragment>', `#include <premultiplied_alpha_fragment>
${rim ? `float rf=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),2.6);gl_FragColor.rgb+=vec3(.0,.8,.78)*rf*${rim.toFixed(2)};` : ''}
if(uD>.002)gl_FragColor.rgb+=vec3(.25,2.6,2.4)*smoothstep(.1,0.,dN-uD);`)
  }
  mat.customProgramCacheKey = () => `story-d${rim}`
  return mat
}

export function kit() {
  const u: Uni = { D: { value: 0 }, X: { value: 0 } }
  const std = (o: T.MeshStandardMaterialParameters, rim = 0) => patch(new T.MeshStandardMaterial(o), u, rim)
  const basic = (o: T.MeshBasicMaterialParameters) => patch(new T.MeshBasicMaterial(o), u)
  const line = (o: T.LineBasicMaterialParameters) => patch(new T.LineBasicMaterial(o), u)
  return {
    u, std, basic, line,
    metal: std({ color: 0x1d2627, metalness: 1, roughness: 0.28 }, 0.25),
    dark: std({ color: 0x0b1213, metalness: 0.9, roughness: 0.45 }, 0.12),
    hot: basic({ color: new T.Color(0.06, 1.9, 1.8) }),
    warm: basic({ color: new T.Color(2.2, 1.15, 0.25) }),
  }
}
export type Kit = ReturnType<typeof kit>

export function canvasTex(w: number, h: number, fn: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  if (ctx) fn(ctx, w, h)
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 8
  return t
}

export const FONT = 'Inter, system-ui, sans-serif'

// A sheet of paper drawn on a canvas: a dark teal page with light text, readable under bloom.
export function paperTex(title: string, lines: string[], opts: { w?: number; h?: number; mark?: number[]; sub?: string } = {}) {
  const { w = 700, h = 960, mark = [], sub } = opts
  return canvasTex(w, h, (c) => {
    c.fillStyle = '#0d2223'; c.fillRect(0, 0, w, h)
    c.strokeStyle = '#1f6563'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6)
    c.fillStyle = '#d5ecea'; c.font = `700 46px ${FONT}`; c.fillText(title, 56, 104)
    if (sub) { c.fillStyle = '#8fb9b6'; c.font = `500 28px ${FONT}`; c.fillText(sub, 56, 150) }
    c.fillStyle = '#2a5856'; c.fillRect(56, 180, w - 112, 4)
    lines.forEach((l, i) => {
      const y = 250 + i * 62
      const on = mark.includes(i)
      c.fillStyle = on ? '#ffb43a' : '#a9cfcc'
      c.font = `${on ? 700 : 500} 32px ${FONT}`
      c.fillText(l, 56, y)
    })
  })
}

// Scatter n points over every mesh and line in a group (in group space).
export function sample(group: T.Object3D, n: number) {
  group.updateMatrixWorld(true)
  const inv = group.matrixWorld.clone().invert()
  const tri: number[] = []
  const cum: number[] = []
  let sum = 0
  const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), e = new T.Vector3(), f = new T.Vector3()
  group.traverse((o) => {
    if (o.userData.noSample || !o.visible) return
    if (o instanceof T.InstancedMesh || o instanceof T.Points || o instanceof T.Sprite) return
    const isMesh = o instanceof T.Mesh
    const isSeg = o instanceof T.LineSegments
    if (!isMesh && !isSeg) return
    const geo = (o as T.Mesh | T.LineSegments).geometry as T.BufferGeometry
    const p = geo.attributes.position
    if (!p) return
    const ix = geo.index
    const m = new T.Matrix4().multiplyMatrices(inv, o.matrixWorld)
    const cnt = ix ? ix.count : p.count
    const st = isMesh ? 3 : 2
    const g = (v: T.Vector3, i: number) => v.fromBufferAttribute(p as T.BufferAttribute, ix ? ix.getX(i) : i).applyMatrix4(m)
    for (let i = 0; i + st <= cnt; i += st) {
      g(a, i); g(b, i + 1)
      if (st === 3) g(c, i + 2); else c.copy(b)
      sum += st === 3 ? e.subVectors(b, a).cross(f.subVectors(c, a)).length() / 2 : a.distanceTo(b) * 0.04
      cum.push(sum)
      tri.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z)
    }
  })
  const out = new Float32Array(n * 3)
  if (!cum.length) return out
  for (let i = 0; i < n; i++) {
    const r = Math.random() * sum
    let lo = 0, hi = cum.length - 1
    while (lo < hi) { const k = (lo + hi) >> 1; if (cum[k] < r) lo = k + 1; else hi = k }
    let x = Math.random(), y = Math.random()
    if (x + y > 1) { x = 1 - x; y = 1 - y }
    for (let k = 0; k < 3; k++) {
      const q = lo * 9 + k
      out[i * 3 + k] = tri[q] + (tri[q + 3] - tri[q]) * x + (tri[q + 6] - tri[q]) * y
    }
  }
  return out
}
