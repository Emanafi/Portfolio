import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { field, prefersReducedMotion, isTouch } from '../lib/field';

const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uMorph;
uniform float uSize;
uniform float uPixelRatio;
uniform float uChaos;
uniform float uPulseAge;
uniform float uScale;
uniform float uHue;
uniform vec3 uMouse;
uniform float uMouseStrength;
attribute vec3 aS1;
attribute vec3 aS2;
attribute vec3 aS3;
attribute vec3 aS4;
attribute float aRand;
attribute vec3 aColor;
varying vec3 vColor;
varying float vAlpha;
${noise}

vec3 wave(vec3 g){
  float t = uTime * 0.6;
  float y = sin(g.x * 0.7 + t) * 0.45 + cos(g.z * 1.1 + t * 0.8) * 0.35 + sin((g.x + g.z) * 0.4 - t * 0.5) * 0.3;
  return vec3(g.x, g.y + y, g.z);
}
vec3 pick(int i){
  if (i == 0) return position;
  if (i == 1) return aS1;
  if (i == 2) return aS2;
  if (i == 3) return wave(aS3);
  return aS4;
}
vec3 hueShift(vec3 c, float a){
  const vec3 k = vec3(0.57735);
  float ca = cos(a);
  return c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca);
}

void main(){
  float m = clamp(uMorph, 0.0, 4.0);
  int a = int(floor(m));
  int b = a < 4 ? a + 1 : 4;
  float f = fract(m);
  // stagger each particle so transitions ripple instead of snapping
  float f2 = smoothstep(0.0, 1.0, clamp((f - aRand * 0.35) / 0.65, 0.0, 1.0));
  vec3 p = mix(pick(a), pick(b), f2) * uScale;

  float t = uTime * 0.18;
  float amp = 0.06 + sin(f2 * 3.14159) * 0.9;
  vec3 q = p * 0.55 + t;
  p += vec3(snoise(q), snoise(q + 17.3), snoise(q + 41.7)) * amp;

  // click shockwave
  float r = length(p);
  float ring = exp(-pow(r - uPulseAge * 7.0, 2.0) * 1.5) * exp(-uPulseAge * 1.4);
  p += normalize(p + 1e-4) * ring * 0.9;

  // konami chaos: blow the field apart in a swirl
  if (uChaos > 0.0) {
    float ang = uChaos * (2.0 + aRand * 4.0);
    mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
    p.xz = rot * p.xz;
    p += normalize(p + vec3(aRand - 0.5)) * uChaos * (1.5 + aRand * 5.0);
  }

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec2 d = world.xy - uMouse.xy;
  float dist = length(d);
  float force = smoothstep(1.8, 0.0, dist) * uMouseStrength;
  world.xy += normalize(d + 1e-4) * force * 0.85;
  world.z += force * 0.6;

  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.35 + aRand * 1.1) * uPixelRatio / -mv.z;

  // a bright "signal" sweeping across the field
  float sweep = pow(sin(world.x * 0.55 - uTime * 1.3 + aRand * 0.6) * 0.5 + 0.5, 6.0);
  vec3 col = hueShift(aColor, uHue);
  vColor = col * (0.55 + sweep * 1.1 + force * 1.5 + ring * 2.0);
  float twinkle = 0.65 + 0.35 * sin(uTime * 2.2 + aRand * 60.0);
  vAlpha = twinkle * smoothstep(-9.0, 2.0, world.z) * (0.8 + uChaos * 0.2);
}`;

const fragmentShader = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  a *= a;
  gl_FragColor = vec4(vColor, a * vAlpha);
}`;

const rand = () => Math.random();
const gauss = () => (rand() + rand() + rand() - 1.5) / 1.5;

function buildGeometry(count) {
  const s0 = new Float32Array(count * 3); // sphere
  const s1 = new Float32Array(count * 3); // galaxy
  const s2 = new Float32Array(count * 3); // dna helix
  const s3 = new Float32Array(count * 3); // wave grid
  const s4 = new Float32Array(count * 3); // torus knot
  const rnd = new Float32Array(count);
  const col = new Float32Array(count * 3);

  const palette = [
    new THREE.Color('#5ef2ff'),
    new THREE.Color('#a98bff'),
    new THREE.Color('#ff6ad5'),
    new THREE.Color('#6d7cff'),
    new THREE.Color('#edece6'),
  ];
  const acid = new THREE.Color('#d4ff3a');
  const golden = Math.PI * (3 - Math.sqrt(5));
  const gridSide = Math.ceil(Math.sqrt(count * 1.6));
  const tilt = 0.95;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    rnd[i] = rand();

    // 0 — fibonacci sphere with a soft shell
    const y = 1 - (i / (count - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    const R = 2.25 * (i % 9 === 0 ? 0.55 + rand() * 0.4 : 0.98 + rand() * 0.05);
    s0[i3] = Math.cos(th) * rad * R;
    s0[i3 + 1] = y * R;
    s0[i3 + 2] = Math.sin(th) * rad * R;

    // 1 — three-armed galaxy, tilted toward camera
    const arm = i % 3;
    const gr = Math.pow(rand(), 0.7) * 4.6 + 0.15;
    const ga = gr * 1.15 + (arm * Math.PI * 2) / 3 + gauss() * 0.35 / (gr * 0.5 + 0.4);
    const gx = Math.cos(ga) * gr;
    const gz = Math.sin(ga) * gr;
    const gy = gauss() * 0.22 * (1.3 - gr / 5);
    s1[i3] = gx;
    s1[i3 + 1] = gy * Math.cos(tilt) - gz * Math.sin(tilt);
    s1[i3 + 2] = gy * Math.sin(tilt) + gz * Math.cos(tilt);

    // 2 — horizontal DNA double helix with rungs
    const ht = (rand() - 0.5) * 13;
    const phase = ht * 1.25;
    const isRung = rand() < 0.22;
    const strand = i % 2 === 0 ? 0 : Math.PI;
    if (isRung) {
      const rungT = Math.round(ht * 2.2) / 2.2;
      const ph = rungT * 1.25;
      const k = rand() * 2 - 1;
      s2[i3] = rungT;
      s2[i3 + 1] = Math.cos(ph) * 1.15 * k;
      s2[i3 + 2] = Math.sin(ph) * 1.15 * k;
    } else {
      const jitter = 0.09;
      s2[i3] = ht;
      s2[i3 + 1] = Math.cos(phase + strand) * 1.15 + gauss() * jitter;
      s2[i3 + 2] = Math.sin(phase + strand) * 1.15 + gauss() * jitter;
    }

    // 3 — undulating terrain grid (displaced in the shader)
    const gi = i % gridSide;
    const gj = Math.floor(i / gridSide);
    s3[i3] = (gi / gridSide - 0.5) * 16;
    s3[i3 + 1] = -1.4;
    s3[i3 + 2] = (gj / (count / gridSide) - 0.5) * 9 - 1;

    // 4 — (2,3) torus knot
    const kt = rand() * Math.PI * 2;
    const p = 2, q = 3;
    const kr = Math.cos(q * kt) + 2.2;
    const cx = kr * Math.cos(p * kt);
    const cy = kr * Math.sin(p * kt);
    const cz = -Math.sin(q * kt);
    const tube = 0.32 * Math.sqrt(rand());
    const ta = rand() * Math.PI * 2;
    s4[i3] = (cx + Math.cos(ta) * tube) * 0.78;
    s4[i3 + 1] = (cy + Math.sin(ta) * tube) * 0.78;
    s4[i3 + 2] = (cz * 1.4 + Math.sin(ta + 1) * tube) * 0.78;

    const c = rand() < 0.045 ? acid : palette[Math.floor(rand() * palette.length)];
    const shade = 0.75 + rand() * 0.5;
    col[i3] = c.r * shade;
    col[i3 + 1] = c.g * shade;
    col[i3 + 2] = c.b * shade;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(s0, 3));
  geo.setAttribute('aS1', new THREE.BufferAttribute(s1, 3));
  geo.setAttribute('aS2', new THREE.BufferAttribute(s2, 3));
  geo.setAttribute('aS3', new THREE.BufferAttribute(s3, 3));
  geo.setAttribute('aS4', new THREE.BufferAttribute(s4, 3));
  geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
  return geo;
}

export const ParticleField = () => {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    const reduced = prefersReducedMotion();
    const touch = isTouch();
    const count = reduced ? 12000 : touch || window.innerWidth < 768 ? 18000 : 42000;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    } catch {
      field.ready = true;
      return undefined; // no WebGL: the page still works, just without the field
    }
    const dpr = Math.min(window.devicePixelRatio, touch ? 1.5 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 8);

    const geometry = buildGeometry(count);
    const uniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uSize: { value: touch ? 44 : 40 },
      uPixelRatio: { value: dpr },
      uChaos: { value: 0 },
      uPulseAge: { value: 100 },
      uScale: { value: 1 },
      uHue: { value: 0 },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uMouseStrength: { value: 0 },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    const fitScale = () => {
      const aspect = el.clientWidth / el.clientHeight;
      uniforms.uScale.value = aspect < 1 ? Math.max(0.55, aspect * 1.05) : 1;
    };
    fitScale();

    const mouse = { x: 0, y: 0, nx: 0, ny: 0, active: 0 };
    const ndc = new THREE.Vector3();
    const onMove = (e) => {
      mouse.nx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse.active = 1;
    };
    const onLeave = () => { mouse.active = 0; };
    const onClick = (e) => {
      if (e.target.closest('a, button, input, textarea, [role="dialog"]')) return;
      field.pulseAt = uniforms.uTime.value;
    };
    let width = el.clientWidth;
    const onResize = () => {
      // Showing or hiding the mobile address bar fires resize mid-scroll. Rebuilding the
      // framebuffer then blanks the canvas and stalls the swipe, so only react to rotation.
      if (touch && el.clientWidth === width) return;
      width = el.clientWidth;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
      fitScale();
    };
    if (!touch) window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('click', onClick);
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let raf = 0;
    let visible = true;
    let frameMs = 16;
    let dimmed = false;
    if (touch) el.style.opacity = 0.5;
    const onVis = () => { visible = document.visibilityState === 'visible'; cancelAnimationFrame(raf); if (visible) { clock.getDelta(); loop(); } };
    document.addEventListener('visibilitychange', onVis);

    const loop = () => {
      if (!visible) return;
      raf = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 0.05);
      // phone struggling to keep up: drop the resolution once rather than stutter
      frameMs += (dt * 1000 - frameMs) * 0.03;
      if (touch && frameMs > 22 && uniforms.uTime.value > 4 && uniforms.uPixelRatio.value > 1) {
        uniforms.uPixelRatio.value = 1;
        renderer.setPixelRatio(1);
      }
      const speed = reduced ? 0.25 : 1;
      uniforms.uTime.value += dt * speed;
      const t = uniforms.uTime.value;
      field.time = t;
      // on a phone the field sits right behind the copy: fade it back once past the hero
      if (touch && dimmed !== field.target > 0) {
        dimmed = !dimmed;
        el.style.opacity = dimmed ? 0.4 : 0.5;
      }

      uniforms.uMorph.value += (field.target - uniforms.uMorph.value) * Math.min(1, dt * 1.6);
      uniforms.uChaos.value += (field.chaos - uniforms.uChaos.value) * Math.min(1, dt * 2.5);
      uniforms.uHue.value += (field.hue - uniforms.uHue.value) * Math.min(1, dt * 2);
      uniforms.uPulseAge.value = t - field.pulseAt;

      mouse.x += (mouse.nx - mouse.x) * Math.min(1, dt * 6);
      mouse.y += (mouse.ny - mouse.y) * Math.min(1, dt * 6);
      ndc.set(mouse.x, mouse.y, 0.5).unproject(camera);
      ndc.sub(camera.position).normalize();
      const dist = -camera.position.z / ndc.z;
      uniforms.uMouse.value.copy(camera.position).add(ndc.multiplyScalar(dist));
      uniforms.uMouseStrength.value += ((touch ? 0 : mouse.active) - uniforms.uMouseStrength.value) * Math.min(1, dt * 3);

      group.rotation.y = t * 0.06 + mouse.x * 0.18;
      group.rotation.x = Math.sin(t * 0.1) * 0.08 - mouse.y * 0.1;
      camera.position.x += (mouse.x * 0.35 - camera.position.x) * Math.min(1, dt * 2);
      camera.position.y += (mouse.y * 0.25 - camera.position.y) * Math.min(1, dt * 2);
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    loop();
    field.ready = true;

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mount}
      aria-hidden="true"
      className="particle-field fixed inset-x-0 top-0 z-0 h-screen pointer-events-none transition-opacity duration-700"
    />
  );
};
