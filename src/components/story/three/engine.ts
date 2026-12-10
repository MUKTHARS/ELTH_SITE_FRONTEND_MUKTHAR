// The MyElth story's 3D engine, in plain three.js.
// One canvas, fixed behind the page. While the opening room is on screen it
// renders the room; after that it renders the story: one model per station,
// with particles that carry the shape of one model into the next as you scroll.
import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { EffectComposer, RenderPass, EffectPass, BloomEffect, ToneMappingEffect, ToneMappingMode, VignetteEffect } from 'postprocessing'
import { S } from '../store'
import { builders, type Model } from './models'
import { sample, clamp, sst, lerp } from './kit'
import { buildRoom, roomBackground, SCREEN } from './room'

const TRAIL = 10

const bgFrag = `precision highp float;varying vec2 v;uniform float time,I,flood,asp;uniform vec2 c,m[${TRAIL}];
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
void main(){vec2 p=v;p.x*=asp;vec2 q=c;q.x*=asp;float d=length((p-q)*vec2(1.,1.05))/min(1.,asp*.75+.25);
float sm=fb(p*1.6+vec2(time*.05,-time*.08)+fb(p*2.+time*.04));
float g=exp(-d*d*1.9)*(.55+sm*.9);
vec2 r=p-vec2(q.x+.5,1.7);float an=atan(r.x,-r.y);float beam=pow(n(vec2(an*9.,time*.12)),3.)*smoothstep(2.6,.2,length(r))*smoothstep(1.,.1,abs(an));
float cur=0.;for(int i=0;i<${TRAIL};i++){vec2 w=m[i];w.x*=asp;float l=length(p-w);cur+=exp(-l*l*(16.+float(i)*9.))*(1.-float(i)/${TRAIL}.)*.16;}
vec3 o=vec3(.001,.004,.005)+vec3(.0,.17,.18)*g*.8+vec3(.05,.8,.76)*pow(g,3.)*.28+vec3(.0,.3,.3)*beam*.45*(.4+sm)+vec3(.02,.45,.44)*cur*(.4+sm);
o=mix(o,vec3(.0,.22,.22)*(1.15-.38*length(p-q)+sm*.25)*smoothstep(-1.15,.9,v.y),flood);
o*=I*smoothstep(-1.35,-.1,v.y+flood*.2);o+=(h(gl_FragCoord.xy+fract(time))-.5)*.006;gl_FragColor=vec4(max(o,0.),1.);}`

const pVert = `attribute vec3 aB;attribute vec4 aR;uniform mat4 uA,uBm;uniform float uMix,time,uS;uniform vec3 uP;varying float vK;
void main(){float k=smoothstep(.16+aR.x*.22,.6+aR.x*.22,uMix);vec3 a=(uA*vec4(position,1.)).xyz,b=(uBm*vec4(aB,1.)).xyz,p=mix(a,b,k);float s=sin(k*3.14159);
vec3 sw=vec3(sin(aR.y*6.28+p.y*2.2+time),cos(aR.z*6.28+p.x*2.+time*.8),sin(aR.x*6.28+p.y*1.7-time));p+=sw*s*(.25+aR.z*1.1);float an=s*(1.2+aR.y);p.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*p.xz*mix(1.,.9,s);
vec3 d=p-uP;float l=length(d.xy);p.xy+=d.xy/(l+.01)*exp(-l*l*3.)*.35*s;
vec4 mv=viewMatrix*vec4(p,1.);vK=s;gl_Position=projectionMatrix*mv;gl_PointSize=uS*(.6+aR.w*1.6)/-mv.z;}`
const pFrag = `uniform float uAl;varying float vK;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.05,d)*uAl;gl_FragColor=vec4(mix(vec3(.03,.85,.8),vec3(.35,1.8,1.7),vK),a);}`
const eVert = `attribute vec4 aR;uniform float time,uS;uniform vec3 uP;varying float a;void main(){vec3 p=position;p.y=mod(p.y+time*(.08+aR.x*.25)+4.,8.)-4.;p.x+=sin(time*.5+aR.y*6.28)*.35;vec3 d=p-vec3(uP.xy,p.z);float l=length(d.xy);p.xy+=d.xy/(l+.01)*exp(-l*l*2.2)*.7;vec4 mv=viewMatrix*vec4(p,1.);a=aR.z*(.5+.5*sin(time*2.+aR.w*20.));gl_Position=projectionMatrix*mv;gl_PointSize=uS*(.6+aR.w*2.)/-mv.z;}`
const eFrag = `uniform float I;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.3,1.6,1.5,smoothstep(.5,.05,d)*a*I);}`

const rnd4 = (n: number) => { const a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); return new T.BufferAttribute(a, 4) }

type Entry = Model & { pts: Float32Array; hot: number }

function buildWorld() {
  const N = S.mobile ? 6000 : 14000
  const list: Entry[] = builders.map((b) => ({ ...b(), pts: new Float32Array(0), hot: 0 }))
  // the copy alternates sides, so the model sits opposite: right for even stations, left for odd
  list.forEach((m, i) => { m.place[0] = Math.abs(m.place[0]) * (i % 2 ? -1 : 1) })
  const ctx = { dt: 10, time: 0, hold: 0.6, hot: 0, mx: 0, my: 0, pointer: new T.Vector3() }
  list.forEach((m) => { m.update(ctx); m.pts = sample(m.group, N) })

  const bgU = { time: { value: 0 }, I: { value: 0 }, flood: { value: 0 }, asp: { value: 1 }, c: { value: new T.Vector2(0.4, 0) }, m: { value: [...Array(TRAIL)].map(() => new T.Vector2()) } }
  const bg = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: bgU, vertexShader: 'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: bgFrag }))
  bg.frustumCulled = false; bg.renderOrder = -10

  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(list[0].pts.slice(), 3))
  g.setAttribute('aB', new T.BufferAttribute(list[1].pts.slice(), 3))
  g.setAttribute('aR', rnd4(N))
  const pU = { uA: { value: new T.Matrix4() }, uBm: { value: new T.Matrix4() }, uMix: { value: 0 }, time: { value: 0 }, uS: { value: 30 }, uP: { value: new T.Vector3() }, uAl: { value: 0 } }
  const parts = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: pU, vertexShader: pVert, fragmentShader: pFrag }))
  parts.frustumCulled = false

  const en = S.mobile ? 120 : 300, ep = new Float32Array(en * 3)
  for (let i = 0; i < en; i++) ep.set([(Math.random() - 0.5) * 14, (Math.random() - 0.5) * 8, Math.random() * 7 - 4], i * 3)
  const eg = new T.BufferGeometry(); eg.setAttribute('position', new T.BufferAttribute(ep, 3)); eg.setAttribute('aR', rnd4(en))
  const eU = { time: { value: 0 }, uS: { value: 30 }, uP: { value: new T.Vector3() }, I: { value: 0 } }
  const embers = new T.Points(eg, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: eU, vertexShader: eVert, fragmentShader: eFrag }))
  embers.frustumCulled = false

  const light = new T.PointLight(0x2affe0, 0, 0, 1.6)
  const key = new T.PointLight(0xd8fffb, 0); key.position.set(-2, 3.5, 4.5)
  const root = new T.Group()
  root.add(bg, parts, embers, light, key, ...list.map((m) => m.group))
  return { list, bgU, parts, pU, eU, light, key, root, seg: 0 }
}

function disposeTree(o: T.Object3D) {
  o.traverse((x) => {
    const m = x as T.Mesh
    if (m.geometry) m.geometry.dispose()
    const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : []
    mats.forEach((mat) => {
      Object.values(mat).forEach((v) => { if (v instanceof T.Texture) v.dispose() })
      mat.dispose()
    })
  })
}

export type Engine = { dispose: () => void }

export async function start(canvas: HTMLCanvasElement, opts: { room: boolean }): Promise<Engine> {
  // wait for the web font, but never long: the scene matters more than the font
  await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 600))])
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false })
  const maxDpr = S.mobile ? 1.5 : 1.75
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr))
  renderer.shadowMap.enabled = opts.room && !S.mobile
  renderer.shadowMap.type = T.PCFSoftShadowMap

  // the story
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 100); camera.position.set(0, 0, 10)
  const es = new T.Scene()
  const glowBox = (c: string, i: number, p: [number, number, number], s: [number, number, number]) => { const m = new T.Mesh(new T.BoxGeometry(...s), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i) })); m.position.set(...p); es.add(m) }
  glowBox('#00cecb', 10, [-6, 4, -5], [1, 6, 5]); glowBox('#00cecb', 9, [7, 2, -4], [1, 7, 4]); glowBox('#7ff2ee', 5, [0, 8, 1], [7, 0.4, 2]); glowBox('#e6fbfa', 5, [-3, 5, 7], [6, 1.2, 0.4]); glowBox('#ffd9a0', 3, [6, 3, 6], [0.6, 4, 0.6]); glowBox('#06403e', 2, [3, -7, 2], [6, 0.4, 4])
  const pm = new T.PMREMGenerator(renderer)
  scene.environment = pm.fromScene(es, 0.02).texture
  // The particle story is the heavy part. With the opening room it is built
  // just after the room is on screen, so the first picture appears quickly.
  let world: ReturnType<typeof buildWorld> | null = null
  const ensureWorld = () => {
    if (!world) { world = buildWorld(); scene.add(world.root); renderer.compile(scene, camera) }
    return world
  }

  const composer = new EffectComposer(renderer, { multisampling: S.mobile ? 0 : 2 })
  composer.addPass(new RenderPass(scene, camera))
  composer.addPass(new EffectPass(camera,
    new BloomEffect({ mipmapBlur: true, intensity: 0.75, luminanceThreshold: 0.45, luminanceSmoothing: 0.3, radius: 0.7 }),
    new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    new VignetteEffect({ offset: 0.25, darkness: 0.6 }),
  ))

  // the opening room
  const FOV = 40, TAN = Math.tan((FOV * Math.PI) / 360)
  const room = opts.room ? buildRoom({ shadows: !S.mobile }) : null
  const roomScene = new T.Scene()
  const roomCam = new T.PerspectiveCamera(FOV, 1, 0.01, 60)
  if (room) {
    roomScene.add(room.root)
    roomScene.background = roomBackground()
    roomScene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
    roomScene.environmentIntensity = 0.5
  }
  pm.dispose()

  // size
  let W = 1, H = 1
  const resize = () => {
    W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight
    renderer.setSize(W, H, false); composer.setSize(W, H)
    camera.aspect = roomCam.aspect = W / H; camera.updateProjectionMatrix(); roomCam.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize); ro.observe(canvas)
  const mv = (e: PointerEvent) => { S.px = (e.clientX / window.innerWidth) * 2 - 1; S.py = 1 - (e.clientY / window.innerHeight) * 2 }
  window.addEventListener('pointermove', mv, { passive: true }); window.addEventListener('pointerdown', mv, { passive: true })

  if (room) renderer.compile(roomScene, roomCam)
  else ensureWorld()

  const tmp = { p: new T.Vector3(), pos: new T.Vector3(), aim: new T.Vector3(), b: new T.Vector3(), time: 0, n: 0, sum: 0, rt: 0 }
  const clock = new T.Clock()

  const renderRoom = (dt: number) => {
    if (!room) return
    const p = S.room, asp = W / H
    room.update((tmp.rt += dt), p)
    // 1. a wide, high shot of the whole room swings down to the table
    const fit = Math.max(1, 1.7 / asp), e = T.MathUtils.smootherstep(p, 0, 0.4), far = asp < 1 ? 0.75 : 0.55
    tmp.pos.set(3.1 * fit, 1.5 + 2.2 * fit, 0.4 + 6.2 * fit).lerp(tmp.b.set(SCREEN.x, SCREEN.y + 0.04, SCREEN.z + far), e)
    tmp.aim.set(0, 0.8, -0.3).lerp(tmp.b.set(SCREEN.x, SCREEN.y, SCREEN.z), e)
    // 2. then closes in on the phone at a steady ratio until its screen fills the window
    const k = T.MathUtils.smootherstep(p, 0.4, 0.9)
    const near = Math.min(SCREEN.h / 2 / TAN, SCREEN.w / 2 / (TAN * asp)) * 0.97
    const dist = near * (far / near) ** (1 - k), r = (dist - near) / (far - near)
    if (p > 0.4) tmp.pos.set(SCREEN.x, lerp(SCREEN.y, SCREEN.y + 0.04, r), SCREEN.z + dist)
    roomCam.position.copy(tmp.pos).add(tmp.b.set(S.mx * 0.15 * r, S.my * 0.06 * r, 0))
    roomCam.lookAt(tmp.aim)
    renderer.toneMapping = T.NeutralToneMapping; renderer.toneMappingExposure = 1
    renderer.render(roomScene, roomCam)
  }

  const renderWorld = (dt: number) => {
    // lower the resolution a step whenever the machine can't keep up
    if (S.intro === 1 && dt < 0.2 && ++tmp.n && (tmp.sum += dt) > 1.5) {
      if (tmp.sum / tmp.n > 0.021 && renderer.getPixelRatio() > 0.75) { renderer.setPixelRatio(Math.max(0.75, renderer.getPixelRatio() * 0.85)); resize() }
      tmp.n = tmp.sum = 0
    }
    const w = ensureWorld()
    const time = (tmp.time += S.reduced ? 0 : dt), n = w.list.length
    let tt = 0
    for (let i = 0; i < n - 1; i++) tt += S.trans[i]
    S.t = S.reduced ? tt : lerp(S.t, tt, 1 - Math.exp(-dt * 7))
    if (Math.abs(S.t - tt) < 0.0004) S.t = tt
    const asp = W / H, hh = Math.tan((camera.fov * Math.PI) / 360) * 10, hw = hh * asp, t = S.t, I = S.intro
    tmp.p.set(S.mx * hw, S.my * hh, 0)
    const seg = clamp(Math.floor(t), 0, n - 2), f = t - seg, nearest = Math.round(t)
    if (seg !== w.seg) {
      w.seg = seg
      const a = w.parts.geometry.attributes
      ;(a.position.array as Float32Array).set(w.list[seg].pts); (a.aB.array as Float32Array).set(w.list[seg + 1].pts)
      a.position.needsUpdate = a.aB.needsUpdate = true
    }
    // the camera pushes through the gap between stations
    const push = S.reduced ? 0 : Math.max(0, Math.sin(f * Math.PI))
    camera.position.set(S.mx * 0.22, S.my * 0.14, 10 - push * 1.6); camera.lookAt(0, 0, 0); camera.rotation.z += push * 0.06 * (seg % 2 ? -1 : 1)
    let cx = 0, cy = 0
    w.list.forEach((m, i) => {
      const dist = Math.abs(t - i), g = m.group, [x, y, s] = m.place
      if (asp < 0.9) { const k = Math.min(0.62, asp * 1.12); g.position.set(0, 1.35 + y * 0.3, 0); g.scale.setScalar(k) }
      else { g.position.set(x * Math.min(1.1, asp / 1.78), y, 0); g.scale.setScalar(s * Math.min(1, asp / 1.5)) }
      const wt = Math.max(0, 1 - dist); cx += (g.position.x * wt) / hw; cy += (g.position.y * wt) / hh
      g.visible = dist < 0.5
      m.u.D.value = S.reduced ? 0 : sst(dist, 0.06, 0.42) * 1.02
      if (dist < 1) {
        const near = Math.hypot(tmp.p.x - g.position.x, tmp.p.y - g.position.y) < 1.8 ? 1 : 0
        m.hot = lerp(m.hot, near, 1 - Math.exp(-dt * 4))
        m.labels?.forEach((l) => { l.opacity = clamp(1 - m.u.D.value * 1.6, 0, 1) })
        m.update({ dt, time, hold: S.hold[i], hot: m.hot, mx: S.mx, my: S.my, pointer: tmp.p })
        g.updateMatrixWorld(true)
      }
    })
    const P = w.pU
    P.uA.value.copy(w.list[seg].group.matrixWorld); P.uBm.value.copy(w.list[seg + 1].group.matrixWorld)
    P.uMix.value = f; P.time.value = time; P.uP.value.copy(tmp.p); P.uS.value = H * 0.03 * renderer.getPixelRatio()
    P.uAl.value = S.reduced ? 0 : sst(f, 0.03, 0.15) * (1 - sst(f, 0.84, 0.97)) * 0.75
    w.parts.visible = P.uAl.value > 0.001
    w.eU.time.value = time; w.eU.uS.value = H * 0.022 * renderer.getPixelRatio(); w.eU.uP.value.copy(tmp.p); w.eU.I.value = I
    const B = w.bgU
    B.time.value = time; B.I.value = I; B.asp.value = asp; B.c.value.set(cx, cy + 0.02)
    const last = (B.flood.value = sst(t, n - 1.5, n - 1))
    B.m.value.forEach((v, i) => (i ? v.lerp(B.m.value[i - 1], 1 - Math.exp(-dt * 22)) : v.set(S.mx, S.my)))
    w.light.position.set(tmp.p.x, tmp.p.y, 2.4); w.light.intensity = I * (nearest === 0 ? 26 : 18) * (1 - last * 0.8)
    w.key.intensity = I * (nearest === 0 ? 8 : 34) * (1 - last)
    scene.environmentIntensity = I * (1 - last * 0.6)
    renderer.toneMapping = T.NoToneMapping
    composer.render(dt)
  }

  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05)
    S.mx = lerp(S.mx, S.px, 1 - Math.exp(-dt * 8)); S.my = lerp(S.my, S.py, 1 - Math.exp(-dt * 8))
    if (room && S.room < 0.93) renderRoom(dt)
    else renderWorld(dt)
  })
  const later = room ? window.setTimeout(ensureWorld, 700) : 0

  return {
    dispose() {
      renderer.setAnimationLoop(null)
      window.clearTimeout(later)
      ro.disconnect()
      window.removeEventListener('pointermove', mv); window.removeEventListener('pointerdown', mv)
      disposeTree(scene); if (room) disposeTree(roomScene)
      composer.dispose(); renderer.dispose()
    },
  }
}
