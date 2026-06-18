// fluid.jsx — WebGL fluid background (ported from the project's FluidBackground.tsx)
// Two-pass simulation: a ping-pong fluid solver writes velocity/ink into a float
// render target, a display shader advects an fbm field by that fluid and paints it
// in the blue→purple→indigo palette. Exposes brightness + active/frozen controls.
const { useEffect, useRef } = React;

const FLUID_VERT = `
varying vec2 v_uv;
void main(){ v_uv = uv; gl_Position = vec4(position, 1.0); }
`;

const FLUID_FRAG = `
precision highp float;
uniform sampler2D uFluidTex;
uniform vec2 uResolution;
uniform vec4 iMouse;
uniform float uBrushSize;
uniform float uBrushStrength;
uniform float uFluidDecay;
uniform float uTrailLength;
uniform float uStopDecay;
varying vec2 v_uv;
vec3 encodeFluid(vec3 s){ return s / 0.8 + 0.5; }
vec3 decodeFluid(vec3 r){ return (r - 0.5) * 0.8; }
float lineDistance(vec2 p, vec2 a, vec2 b){
  vec2 ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
  return length(p - (a + t * ab));
}
void main(){
  vec2 pixel = v_uv * uResolution;
  vec2 texel = 1.0 / uResolution;
  vec3 prev = decodeFluid(texture2D(uFluidTex, v_uv).rgb);
  vec2 vel = prev.rg;
  float ink = prev.b;
  vec3 left  = decodeFluid(texture2D(uFluidTex, v_uv + vec2(-texel.x, 0.0)).rgb);
  vec3 right = decodeFluid(texture2D(uFluidTex, v_uv + vec2( texel.x, 0.0)).rgb);
  vec3 up    = decodeFluid(texture2D(uFluidTex, v_uv + vec2(0.0,  texel.y)).rgb);
  vec3 down  = decodeFluid(texture2D(uFluidTex, v_uv + vec2(0.0, -texel.y)).rgb);
  vec2 avgVel = (left.rg + right.rg + up.rg + down.rg) * 0.25;
  float avgInk = (left.b + right.b + up.b + down.b) * 0.25;
  vel = mix(vel, avgVel, 0.28);
  ink = mix(ink, avgInk, 0.28);
  vec2 advUV = v_uv - vel * texel * 1.2;
  vec3 advected = decodeFluid(texture2D(uFluidTex, advUV).rgb);
  vel = mix(vel, advected.rg, 0.45);
  ink = mix(ink, advected.b, 0.45);
  vec2 mousePos = iMouse.xy;
  vec2 mousePrev = iMouse.zw;
  vec2 motionVec = mousePos - mousePrev;
  float motionLen = length(motionVec);
  if (motionLen > 6.0) motionVec = motionVec / motionLen * 6.0;
  bool hasMotion = length(iMouse.xy) > 0.0;
  if (hasMotion) {
    float qLine = lineDistance(pixel, mousePos, mousePrev);
    float qPoint = distance(pixel, mousePos);
    float q = mix(qLine, qPoint, 0.4);
    float brushSizeFactor = 2.2e-4 / uBrushSize;
    float strengthFactor = 0.03 * uBrushStrength;
    float brushMask = exp(-q * q * brushSizeFactor);
    vel += motionVec * brushMask * strengthFactor;
    ink += brushMask * strengthFactor * 3.0;
  }
  vel *= uFluidDecay;
  ink *= uTrailLength;
  if (hasMotion && motionLen < 0.5) {
    float cursorDist = distance(pixel, mousePos);
    float nearCursor = exp(-cursorDist * cursorDist * 1e-5);
    vel *= mix(1.0, uStopDecay, nearCursor);
    ink *= mix(1.0, uStopDecay, nearCursor);
  }
  vel = clamp(vel, vec2(-0.4), vec2(0.4));
  ink = clamp(ink, -0.4, 0.4);
  gl_FragColor = vec4(encodeFluid(vec3(vel, ink)), 1.0);
}
`;

const DISPLAY_VERT = `
varying vec2 v_uv;
void main(){ v_uv = uv; gl_Position = vec4(position, 1.0); }
`;

const DISPLAY_FRAG = `
precision highp float;
uniform float u_time;
uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform sampler2D u_fluid;
uniform float u_scroll_progr;
uniform float u_bright;
varying vec2 v_uv;
float rand(vec2 n){ return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = rand(i);
  float b = rand(i + vec2(1.0, 0.0));
  float c = rand(i + vec2(0.0, 1.0));
  float d = rand(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){
  float sum = 0.0; float amp = 0.5; float freq = 1.0;
  for (int i = 0; i < 6; i++){ sum += noise(p * freq) * amp; amp *= 0.5; freq *= 2.0; }
  return sum;
}
vec3 sampleFluidState(vec2 uv){ vec3 raw = texture2D(u_fluid, uv).rgb; return (raw - 0.5) * 0.8; }
void main(){
  vec2 uv = v_uv;
  vec3 fluidState = sampleFluidState(v_uv);
  vec2 fluidVel = fluidState.rg;
  float fluidInk = fluidState.b;
  uv += fluidVel * (0.038 + 0.18 * fluidInk);
  uv = (uv - 0.5) * (1.0 - u_scroll_progr * 0.8) + 0.5;
  uv = uv * 2.0 - 1.0;
  vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
  uv *= aspect;
  float t = u_time * 0.2;
  vec2 mouseNorm = u_mouse;
  t += length(mouseNorm) * 0.1;
  vec2 movement;
  movement.x = fbm(uv * 0.5 + t);
  movement.y = fbm(uv * 0.5 + t + 2.0);
  float pattern = fbm(uv + movement);
  pattern = smoothstep(0.0, 1.0, pattern);
  vec3 color1 = vec3(0.02, 0.02, 0.03);
  vec3 color2 = vec3(0.08, 0.12, 0.22);
  vec3 color3 = COL_BLUE;
  vec3 color4 = COL_PURPLE;
  vec3 finalColor = mix(mix(color1, color2, pattern), mix(color3, color4, pattern * pattern), pattern * 0.7);
  finalColor += vec3(0.08, 0.05, 0.15) * exp(-length(v_uv - 0.5) * 3.0) * (1.0 - u_scroll_progr);
  float vignette = smoothstep(0.8, 0.2, length(v_uv - 0.5));
  finalColor *= vignette * 1.2 * u_bright;
  gl_FragColor = vec4(finalColor, 1.0);
}
`;

function hexToVec3(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  return `vec3(${r.toFixed(4)}, ${g.toFixed(4)}, ${b.toFixed(4)})`;
}

function FluidBackground({ active = true, brightness = 1.0, frozen = false, accent = '#4a9eff', purple = '#9d72ff' }) {
  const containerRef = useRef(null);
  const stateRef = useRef({});

  // re-create only when colors change (shader is compiled with them inlined)
  useEffect(() => {
    const THREE = window.THREE;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    const container = containerRef.current;
    if (!container || !THREE) return;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    let w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    Object.assign(renderer.domElement.style, { width: '100%', height: '100%', display: 'block' });
    container.appendChild(renderer.domElement);

    let simW = Math.floor(w * 0.5), simH = Math.floor(h * 0.5);
    const rtOpts = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, type: THREE.FloatType };
    let fluidA = new THREE.WebGLRenderTarget(simW, simH, rtOpts);
    let fluidB = new THREE.WebGLRenderTarget(simW, simH, rtOpts);
    const quadGeo = new THREE.PlaneGeometry(2, 2);

    const fluidMat = new THREE.ShaderMaterial({
      vertexShader: FLUID_VERT,
      fragmentShader: FLUID_FRAG,
      uniforms: {
        uFluidTex: { value: fluidA.texture },
        uResolution: { value: new THREE.Vector2(simW, simH) },
        iMouse: { value: new THREE.Vector4(0, 0, 0, 0) },
        uBrushSize: { value: 1.0 },
        uBrushStrength: { value: 1.0 },
        uFluidDecay: { value: 0.985 },
        uTrailLength: { value: 0.97 },
        uStopDecay: { value: 0.92 },
      },
    });

    const frag = DISPLAY_FRAG
      .replace('COL_BLUE', hexToVec3(accent))
      .replace('COL_PURPLE', hexToVec3(purple));

    const displayMat = new THREE.ShaderMaterial({
      vertexShader: DISPLAY_VERT,
      fragmentShader: frag,
      uniforms: {
        u_time: { value: 0 },
        u_mouse: { value: new THREE.Vector2(0, 0) },
        u_resolution: { value: new THREE.Vector2(w, h) },
        u_fluid: { value: fluidA.texture },
        u_scroll_progr: { value: 0 },
        u_bright: { value: brightness },
      },
    });
    stateRef.current.displayMat = displayMat;

    const fluidScene = new THREE.Scene();
    fluidScene.add(new THREE.Mesh(quadGeo, fluidMat));
    const displayScene = new THREE.Scene();
    displayScene.add(new THREE.Mesh(quadGeo, displayMat));
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const startTime = performance.now();
    const mouse = { x: 0, y: 0, px: 0, py: 0 };
    let mouseTimer = null;
    const currentMouse = { x: 0.5, y: 0.5 };
    let frame = 0;

    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!stateRef.current.active) return;
      const elapsed = stateRef.current.frozen ? 6.0 : (performance.now() - startTime) / 1000;

      const tx = mouse.x / window.innerWidth;
      const ty = 1.0 - mouse.y / window.innerHeight;
      currentMouse.x += (tx - currentMouse.x) * 0.05;
      currentMouse.y += (ty - currentMouse.y) * 0.05;
      displayMat.uniforms.u_mouse.value.set(currentMouse.x, currentMouse.y);
      displayMat.uniforms.u_scroll_progr.value = stateRef.current.scroll || 0;
      displayMat.uniforms.u_bright.value = stateRef.current.brightness;

      fluidMat.uniforms.uFluidTex.value = fluidA.texture;
      fluidMat.uniforms.iMouse.value.set(
        mouse.x * simW / w, (1 - mouse.y / h) * simH,
        mouse.px * simW / w, (1 - mouse.py / h) * simH
      );
      renderer.setRenderTarget(fluidB);
      renderer.render(fluidScene, camera);
      const tmp = fluidA; fluidA = fluidB; fluidB = tmp;

      displayMat.uniforms.u_time.value = elapsed;
      displayMat.uniforms.u_fluid.value = fluidA.texture;
      renderer.setRenderTarget(null);
      renderer.render(displayScene, camera);
    };
    animate();

    let st = null;
    if (ScrollTrigger) {
      st = ScrollTrigger.create({
        trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true,
        onUpdate: (self) => { stateRef.current.scroll = self.progress; },
      });
    }

    const onMove = (e) => {
      mouse.px = mouse.x; mouse.py = mouse.y;
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (mouseTimer) clearTimeout(mouseTimer);
      mouseTimer = setTimeout(() => { mouse.x = 0; mouse.y = 0; mouse.px = 0; mouse.py = 0; }, 100);
    };
    const onResize = () => {
      w = window.innerWidth; h = window.innerHeight;
      renderer.setSize(w, h);
      displayMat.uniforms.u_resolution.value.set(w, h);
      simW = Math.floor(w * 0.5); simH = Math.floor(h * 0.5);
      fluidA.setSize(simW, simH); fluidB.setSize(simW, simH);
      fluidMat.uniforms.uResolution.value.set(simW, simH);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('resize', onResize);

    return () => {
      if (st) st.kill();
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      if (mouseTimer) clearTimeout(mouseTimer);
      fluidA.dispose(); fluidB.dispose();
      fluidMat.dispose(); displayMat.dispose(); quadGeo.dispose(); renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, [accent, purple]);

  // live-update mutable controls without rebuilding the GL context
  stateRef.current.active = active;
  stateRef.current.brightness = brightness;
  stateRef.current.frozen = frozen;

  return (
    <div ref={containerRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}></div>
  );
}

window.FluidBackground = FluidBackground;
