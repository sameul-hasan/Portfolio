import * as THREE from "three";

const canvas = document.getElementById("webgl-canvas");
const stageEl = document.getElementById("hero-3d-stage");
const motionBtn = document.getElementById("scene-motion-toggle");

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const darkSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

window.__portfolioMotionPaused = reducedMotionQuery.matches;

const SNOISE_GLSL = `
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

const sphereVertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uNoiseDensity;
  uniform float uNoiseStrength;
  uniform vec2 uPointer;
  uniform float uHover;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vNoise;
  varying float vPulse;

  ${SNOISE_GLSL}

  void main() {
    vec3 pos = position;
    vec3 nrm = normalize(position);

    float n1 = snoise(nrm * uNoiseDensity + vec3(uTime * 0.21, -uTime * 0.15, uTime * 0.18));
    float n2 = snoise(nrm * (uNoiseDensity * 2.15) - vec3(uTime * 0.32));
    float combined = n1 * 0.72 + n2 * 0.28;

    float pointerDist = length(nrm.xy - uPointer * 0.85);
    float ripple = exp(-pointerDist * 2.8) * uHover * 0.22;

    pos += nrm * (combined * uNoiseStrength + ripple);

    vNoise = combined;
    vPulse = ripple;
    vLocalPos = nrm;
    vNormal = normalize(normalMatrix * nrm);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = 2.55 + (combined * 1.25) + (ripple * 5.8);
    gl_PointSize = max(1.2, baseSize * uPixelRatio * (7.1 / max(1.0, -mvPosition.z)));
  }
`;

const sphereFragmentShader = `
  uniform vec3 uColorDeep;
  uniform vec3 uColorMid;
  uniform vec3 uColorWarm;
  uniform vec3 uColorRim;
  uniform float uOpacity;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vNoise;
  varying float vPulse;

  void main() {
    float dist = distance(gl_PointCoord, vec2(0.5));
    if (dist > 0.5) discard;
    float alphaCircle = smoothstep(0.5, 0.08, dist);

    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);
    float ndotv = abs(dot(viewDir, normal));
    float fresnel = pow(clamp(1.0 - ndotv, 0.0, 1.0), 2.15);

    float verticalMix = clamp(vLocalPos.y * 0.5 + 0.5, 0.0, 1.0);
    float noiseMix = clamp(vNoise * 0.65 + 0.5, 0.0, 1.0);

    vec3 auroraBase = mix(uColorDeep, uColorMid, noiseMix);
    auroraBase = mix(auroraBase, uColorWarm, smoothstep(0.42, 0.92, verticalMix) * 0.48);
    vec3 tone = mix(auroraBase, uColorRim, clamp(fresnel * 0.92 + vPulse * 1.45, 0.0, 1.0));

    float alpha = alphaCircle * (0.34 + fresnel * 0.66) * uOpacity;
    gl_FragColor = vec4(tone, alpha);
  }
`;

const dustVertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScroll;
  attribute float aSeed;
  varying float vAlpha;
  varying float vTint;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.26 + aSeed) * 0.22 + (uScroll * 1.15);
    pos.x += cos(uTime * 0.21 + aSeed * 1.3) * 0.16;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = max(1.0, (1.75 + sin(aSeed + uTime) * 0.55) * uPixelRatio * (7.8 / max(1.0, -mvPosition.z)));
    vAlpha = smoothstep(18.0, 2.0, -mvPosition.z) * (0.26 + 0.2 * sin(uTime * 0.85 + aSeed));
    vTint = fract(aSeed * 0.37);
  }
`;

const dustFragmentShader = `
  uniform vec3 uDustCool;
  uniform vec3 uDustWarm;
  varying float vAlpha;
  varying float vTint;

  void main() {
    float dist = distance(gl_PointCoord, vec2(0.5));
    if (dist > 0.5) discard;
    float glow = smoothstep(0.5, 0.05, dist);
    vec3 col = mix(uDustCool, uDustWarm, smoothstep(0.65, 0.95, vTint));
    gl_FragColor = vec4(col, glow * vAlpha);
  }
`;

function resolveIsDark() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute("content") || "dark light";
  if (content === "dark") return true;
  if (content === "light") return false;
  return !window.matchMedia("(prefers-color-scheme: light)").matches;
}

function initScene() {
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
  } catch {
    canvas.hidden = true;
    if (motionBtn) motionBtn.hidden = true;
    return;
  }

  const getDpr = () => Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(getDpr());
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    39,
    window.innerWidth / Math.max(window.innerHeight, 1),
    0.1,
    60
  );
  camera.position.set(0, 0, 7.6);

  const sculptureGroup = new THREE.Group();
  scene.add(sculptureGroup);

  // Primary Aurora Simplex-Noise Fresnel Particle Sphere
  const sphereGeo = new THREE.IcosahedronGeometry(1.62, 26);
  const sphereUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: getDpr() },
    uNoiseDensity: { value: 1.55 },
    uNoiseStrength: { value: 0.25 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uHover: { value: 0 },
    uColorDeep: { value: new THREE.Color("#312e81") },
    uColorMid: { value: new THREE.Color("#a855f7") },
    uColorWarm: { value: new THREE.Color("#f59e0b") },
    uColorRim: { value: new THREE.Color("#38bdf8") },
    uOpacity: { value: 1.0 }
  };

  const sphereMat = new THREE.ShaderMaterial({
    vertexShader: sphereVertexShader,
    fragmentShader: sphereFragmentShader,
    uniforms: sphereUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const particleSphere = new THREE.Points(sphereGeo, sphereMat);
  sculptureGroup.add(particleSphere);

  // Subtle Equatorial & Meridian Hairlines
  const guideMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.13
  });
  const equatorRing = new THREE.Mesh(new THREE.TorusGeometry(2.14, 0.0055, 12, 140), guideMat);
  equatorRing.rotation.set(1.15, 0.28, 0.1);
  sculptureGroup.add(equatorRing);

  const meridianRing = new THREE.Mesh(new THREE.TorusGeometry(2.32, 0.0045, 12, 140), guideMat);
  meridianRing.rotation.set(-0.68, 0.85, 0.4);
  sculptureGroup.add(meridianRing);

  // Ambient Aurora Depth Field
  const dustCount = 420;
  const dustPos = new Float32Array(dustCount * 3);
  const dustSeeds = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 20;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
    dustPos[i * 3 + 2] = -1.2 - Math.random() * 14;
    dustSeeds[i] = Math.random() * Math.PI * 2;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute("aSeed", new THREE.BufferAttribute(dustSeeds, 1));

  const dustUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: getDpr() },
    uScroll: { value: 0 },
    uDustCool: { value: new THREE.Color("#93c5fd") },
    uDustWarm: { value: new THREE.Color("#fbbf24") }
  };

  const dustMat = new THREE.ShaderMaterial({
    vertexShader: dustVertexShader,
    fragmentShader: dustFragmentShader,
    uniforms: dustUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const dustPoints = new THREE.Points(dustGeo, dustMat);
  scene.add(dustPoints);

  function applySceneTheme() {
    const isDark = resolveIsDark();
    if (isDark) {
      sphereUniforms.uColorDeep.value.set("#312e81");
      sphereUniforms.uColorMid.value.set("#a855f7");
      sphereUniforms.uColorWarm.value.set("#f59e0b");
      sphereUniforms.uColorRim.value.set("#38bdf8");
      sphereMat.blending = THREE.AdditiveBlending;
      guideMat.color.setHex(0x38bdf8);
      dustUniforms.uDustCool.value.set("#93c5fd");
      dustUniforms.uDustWarm.value.set("#fbbf24");
      dustMat.blending = THREE.AdditiveBlending;
    } else {
      sphereUniforms.uColorDeep.value.set("#0f172a");
      sphereUniforms.uColorMid.value.set("#4f46e5");
      sphereUniforms.uColorWarm.value.set("#d97706");
      sphereUniforms.uColorRim.value.set("#0284c7");
      sphereMat.blending = THREE.NormalBlending;
      guideMat.color.setHex(0x475569);
      dustUniforms.uDustCool.value.set("#475569");
      dustUniforms.uDustWarm.value.set("#b45309");
      dustMat.blending = THREE.NormalBlending;
    }
    sphereMat.needsUpdate = true;
    dustMat.needsUpdate = true;
    renderSingleFrame();
  }

  const ndcVec = new THREE.Vector3();
  const dirVec = new THREE.Vector3();
  const stageWorldTarget = new THREE.Vector3(1.85, 0.05, 0);
  let stageScaleTarget = 1;

  function updateStageAnchor() {
    if (!stageEl) return;
    const rect = stageEl.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;

    ndcVec.set((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1, 0.5);
    ndcVec.unproject(camera);
    dirVec.copy(ndcVec).sub(camera.position).normalize();
    const distanceToZero = -camera.position.z / dirVec.z;
    stageWorldTarget.copy(camera.position).addScaledVector(dirVec, distanceToZero);

    const visibleHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.position.z;
    const worldPerPixel = visibleHeight / Math.max(window.innerHeight, 1);
    const stageWorldRadius = Math.min(rect.width, rect.height) * worldPerPixel * 0.5;
    stageScaleTarget = THREE.MathUtils.clamp(stageWorldRadius / 2.32, 0.56, 1.06);
  }

  const targetPointer = new THREE.Vector2(0, 0);
  let hoverTarget = 0;
  let isDragging = false;
  let lastDragX = 0;
  let lastDragY = 0;
  let dragRotX = 0;
  let dragRotY = 0;
  let velRotX = 0;
  let velRotY = 0;

  window.addEventListener(
    "pointermove",
    (event) => {
      targetPointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
      hoverTarget = 1;
    },
    { passive: true }
  );

  if (stageEl) {
    stageEl.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      isDragging = true;
      lastDragX = event.clientX;
      lastDragY = event.clientY;
      stageEl.classList.add("is-dragging");
      try {
        stageEl.setPointerCapture(event.pointerId);
      } catch {}
    });

    stageEl.addEventListener("pointermove", (event) => {
      if (!isDragging) return;
      const dx = event.clientX - lastDragX;
      const dy = event.clientY - lastDragY;
      lastDragX = event.clientX;
      lastDragY = event.clientY;
      velRotY = dx * 0.008;
      velRotX = dy * 0.008;
      dragRotY += velRotY;
      dragRotX = THREE.MathUtils.clamp(dragRotX + velRotX, -1.25, 1.25);
      if (window.__portfolioMotionPaused) renderSingleFrame();
    });

    const endDrag = (event) => {
      if (!isDragging) return;
      isDragging = false;
      stageEl.classList.remove("is-dragging");
      try {
        stageEl.releasePointerCapture(event.pointerId);
      } catch {}
    };

    stageEl.addEventListener("pointerup", endDrag);
    stageEl.addEventListener("pointercancel", endDrag);
  }

  let rafId = 0;
  let lastTime = performance.now();
  let simTime = 0;

  function stepScene(dt, animateMotion) {
    updateStageAnchor();

    const scrollY = window.scrollY || 0;
    const vh = Math.max(window.innerHeight, 1);
    const scrollProgress = THREE.MathUtils.clamp(scrollY / (vh * 0.9), 0, 1);

    const targetX = THREE.MathUtils.lerp(stageWorldTarget.x, 1.5, scrollProgress);
    const targetY = THREE.MathUtils.lerp(stageWorldTarget.y, 0.1, scrollProgress);
    const targetZ = THREE.MathUtils.lerp(0, -4.6, scrollProgress);
    const targetScale = stageScaleTarget * THREE.MathUtils.lerp(1, 0.84, scrollProgress);

    if (animateMotion) {
      sculptureGroup.position.x = THREE.MathUtils.lerp(sculptureGroup.position.x, targetX, 0.1);
      sculptureGroup.position.y = THREE.MathUtils.lerp(sculptureGroup.position.y, targetY, 0.1);
      sculptureGroup.position.z = THREE.MathUtils.lerp(sculptureGroup.position.z, targetZ, 0.1);
      sculptureGroup.scale.setScalar(THREE.MathUtils.lerp(sculptureGroup.scale.x, targetScale, 0.1));
    } else {
      sculptureGroup.position.set(targetX, targetY, targetZ);
      sculptureGroup.scale.setScalar(targetScale);
    }

    const isDark = resolveIsDark();
    const fade = THREE.MathUtils.lerp(1, 0.2, scrollProgress);
    sphereUniforms.uOpacity.value = fade;
    guideMat.opacity = (isDark ? 0.14 : 0.11) * fade;
    dustUniforms.uScroll.value = scrollY / vh;

    if (animateMotion) {
      simTime += dt;
      sphereUniforms.uTime.value = simTime;
      dustUniforms.uTime.value = simTime;

      sphereUniforms.uPointer.value.lerp(targetPointer, 0.08);
      sphereUniforms.uHover.value = THREE.MathUtils.lerp(sphereUniforms.uHover.value, hoverTarget, 0.06);

      if (!isDragging) {
        dragRotX += velRotX;
        dragRotY += velRotY;
        velRotX *= 0.93;
        velRotY *= 0.93;
      }

      particleSphere.rotation.y = simTime * 0.09 + dragRotY + sphereUniforms.uPointer.value.x * 0.24;
      particleSphere.rotation.x = dragRotX - sphereUniforms.uPointer.value.y * 0.2;

      equatorRing.rotation.z += dt * 0.13;
      equatorRing.rotation.y += dt * 0.08;
      meridianRing.rotation.x -= dt * 0.1;
      meridianRing.rotation.z -= dt * 0.08;

      dustPoints.rotation.y = simTime * 0.014 + sphereUniforms.uPointer.value.x * 0.05;
    } else {
      particleSphere.rotation.y = dragRotY;
      particleSphere.rotation.x = dragRotX;
    }
  }

  function renderSingleFrame() {
    stepScene(0, false);
    renderer.render(scene, camera);
  }

  function animate(now) {
    if (window.__portfolioMotionPaused || document.hidden) {
      rafId = 0;
      return;
    }
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    stepScene(dt, true);
    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);
  }

  function startLoop() {
    if (rafId || window.__portfolioMotionPaused || document.hidden) return;
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(animate);
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function syncMotionButtonText() {
    if (!motionBtn) return;
    motionBtn.textContent = window.__portfolioMotionPaused ? "Resume 3D" : "Pause 3D";
  }

  if (motionBtn) {
    syncMotionButtonText();
    motionBtn.addEventListener("click", () => {
      window.__portfolioMotionPaused = !window.__portfolioMotionPaused;
      syncMotionButtonText();
      window.dispatchEvent(
        new CustomEvent("portfolio:motionchange", {
          detail: { paused: window.__portfolioMotionPaused }
        })
      );
      if (window.__portfolioMotionPaused) {
        stopLoop();
        renderSingleFrame();
      } else {
        startLoop();
      }
    });
  }

  reducedMotionQuery.addEventListener("change", (event) => {
    window.__portfolioMotionPaused = event.matches;
    syncMotionButtonText();
    if (event.matches) {
      stopLoop();
      renderSingleFrame();
    } else {
      startLoop();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  window.addEventListener(
    "resize",
    () => {
      const dpr = getDpr();
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(dpr);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      sphereUniforms.uPixelRatio.value = dpr;
      dustUniforms.uPixelRatio.value = dpr;
      updateStageAnchor();
      if (window.__portfolioMotionPaused) renderSingleFrame();
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    () => {
      if (window.__portfolioMotionPaused) renderSingleFrame();
    },
    { passive: true }
  );

  const metaEl = document.querySelector('meta[name="color-scheme"]');
  if (metaEl) {
    const metaObserver = new MutationObserver(applySceneTheme);
    metaObserver.observe(metaEl, { attributes: true, attributeFilter: ["content"] });
  }
  darkSchemeQuery.addEventListener("change", applySceneTheme);

  updateStageAnchor();
  sculptureGroup.position.copy(stageWorldTarget);
  sculptureGroup.scale.setScalar(stageScaleTarget);
  applySceneTheme();

  canvas.classList.add("is-ready");
  stageEl?.classList.add("webgl-active");

  if (window.__portfolioMotionPaused) {
    renderSingleFrame();
  } else {
    startLoop();
  }
}

initScene();
