/* ================================================
   Henok Birhanu — Demo Page JavaScript
   Three.js 3D Scenes + Scroll Animations + Interactions
   ================================================ */

// ============ PAGE TRANSITION ============
window.addEventListener('load', () => {
  const trans = document.querySelector('.page-transition');
  if (trans) {
    setTimeout(() => {
      trans.classList.add('fade-out');
      setTimeout(() => trans.remove(), 600);
    }, 600);
  }
});

// ============ CURSOR GLOW ============
const cursorGlow = document.querySelector('.cursor-glow');
if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', e => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
}

// ============ SCROLL PROGRESS ============
const progressBar = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  if (progressBar) progressBar.style.width = pct + '%';
});

// ============ NAV DOTS ============
const sections = document.querySelectorAll('[data-section]');
const dots = document.querySelectorAll('.nav-dot');
dots.forEach(dot => {
  dot.addEventListener('click', () => {
    const target = document.querySelector(dot.dataset.target);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
const updateDots = () => {
  let current = 0;
  sections.forEach((s, i) => {
    const rect = s.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.5) current = i;
  });
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
};
window.addEventListener('scroll', updateDots);
updateDots();

// ============ SCROLL REVEAL ============
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObs.observe(el));

// ============ BACK BUTTON TRANSITION ============
document.getElementById('backBtn')?.addEventListener('click', (e) => {
  e.preventDefault();
  const overlay = document.createElement('div');
  overlay.className = 'page-transition';
  overlay.innerHTML = '<div class="transition-logo"></div>';
  document.body.appendChild(overlay);
  setTimeout(() => { window.location.href = 'index.html#cta'; }, 500);
});

// ============ THREE.JS HERO SCENE ============
(function initHeroScene() {
  const container = document.getElementById('heroCanvas');
  if (!container || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.set(0, 2, 12);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Lights
  const ambient = new THREE.AmbientLight(0x8a5cf6, 0.3);
  scene.add(ambient);
  const point1 = new THREE.PointLight(0x8a5cf6, 2, 30);
  point1.position.set(5, 5, 5);
  scene.add(point1);
  const point2 = new THREE.PointLight(0x06d6a0, 1.5, 30);
  point2.position.set(-5, 3, -5);
  scene.add(point2);
  const point3 = new THREE.PointLight(0xf72585, 1, 20);
  point3.position.set(0, -3, 8);
  scene.add(point3);

  // Glass building group
  const buildings = new THREE.Group();
  scene.add(buildings);

  // Create modern glass buildings
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x8a5cf6, metalness: 0.3, roughness: 0.1,
    transparent: true, opacity: 0.4, side: THREE.DoubleSide
  });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xc0c0ff, metalness: 0.8, roughness: 0.2 });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x8a5cf6, transparent: true, opacity: 0.6 });

  // Central tower
  const tower = new THREE.Mesh(new THREE.BoxGeometry(2, 6, 2), glassMat);
  tower.position.y = 3;
  buildings.add(tower);

  // Tower frames (edges)
  const edgesGeo = new THREE.EdgesGeometry(tower.geometry);
  const edgesMat = new THREE.LineBasicMaterial({ color: 0xb090ff, linewidth: 1 });
  const edges = new THREE.LineSegments(edgesGeo, edgesMat);
  edges.position.copy(tower.position);
  buildings.add(edges);

  // Side buildings
  for (let i = 0; i < 4; i++) {
    const w = 1 + Math.random() * 1.5;
    const h = 2 + Math.random() * 3;
    const d = 1 + Math.random() * 1.5;
    const bld = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glassMat.clone());
    const angle = (i / 4) * Math.PI * 2;
    bld.position.set(Math.cos(angle) * 4, h / 2, Math.sin(angle) * 4);
    buildings.add(bld);
    const bEdges = new THREE.LineSegments(new THREE.EdgesGeometry(bld.geometry), edgesMat);
    bEdges.position.copy(bld.position);
    buildings.add(bEdges);
  }

  // Ground grid
  const gridHelper = new THREE.GridHelper(30, 30, 0x8a5cf6, 0x1a1a3a);
  gridHelper.position.y = 0;
  scene.add(gridHelper);

  // Floating particles
  const partGeo = new THREE.BufferGeometry();
  const partCount = 200;
  const partPos = new Float32Array(partCount * 3);
  for (let i = 0; i < partCount; i++) {
    partPos[i * 3] = (Math.random() - 0.5) * 30;
    partPos[i * 3 + 1] = Math.random() * 15;
    partPos[i * 3 + 2] = (Math.random() - 0.5) * 30;
  }
  partGeo.setAttribute('position', new THREE.BufferAttribute(partPos, 3));
  const partMat = new THREE.PointsMaterial({ color: 0x8a5cf6, size: 0.08, transparent: true, opacity: 0.6 });
  const particles = new THREE.Points(partGeo, partMat);
  scene.add(particles);

  // Orbiting ring
  const ringGeo = new THREE.TorusGeometry(5, 0.02, 8, 100);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x06d6a0, transparent: true, opacity: 0.5 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 3;
  scene.add(ring);

  let mouseX = 0, mouseY = 0;
  container.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / container.clientWidth - 0.5) * 2;
    mouseY = (e.clientY / container.clientHeight - 0.5) * 2;
  });

  function animate() {
    requestAnimationFrame(animate);
    const t = Date.now() * 0.001;
    buildings.rotation.y += 0.003;
    ring.rotation.z = t * 0.3;
    particles.rotation.y = t * 0.05;

    // Camera follows mouse slightly
    camera.position.x += (mouseX * 3 - camera.position.x) * 0.02;
    camera.position.y += (-mouseY * 1.5 + 3 - camera.position.y) * 0.02;
    camera.lookAt(0, 2, 0);

    // Animate particle shimmer
    const pos = particles.geometry.attributes.position.array;
    for (let i = 0; i < partCount; i++) {
      pos[i * 3 + 1] += Math.sin(t + i) * 0.002;
    }
    particles.geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
})();

// ============ PROCESS CARD CANVASES ============
(function initProcessCanvases() {
  // Concept - wireframe brain / idea
  const c1 = document.getElementById('processCanvas1');
  if (c1) {
    const ctx = c1.getContext('2d');
    const W = c1.width = c1.parentElement.clientWidth;
    const H = c1.height = 160;
    (function draw() {
      requestAnimationFrame(draw);
      const t = Date.now() * 0.001;
      ctx.clearRect(0, 0, W, H);
      // Rotating wireframe sphere (concept/idea)
      const cx = W / 2, cy = H / 2, r = 45;
      ctx.strokeStyle = 'rgba(138,92,246,0.4)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI + t * 0.5;
        ctx.beginPath();
        for (let j = 0; j <= 40; j++) {
          const phi = (j / 40) * Math.PI * 2;
          const x3d = r * Math.cos(phi) * Math.cos(angle);
          const z3d = r * Math.cos(phi) * Math.sin(angle);
          const y3d = r * Math.sin(phi);
          const scale = 1 / (1 + z3d * 0.005);
          const sx = cx + x3d * scale;
          const sy = cy + y3d * scale;
          j === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      // Floating idea dots
      for (let i = 0; i < 12; i++) {
        const a = t * 0.7 + i * 0.5;
        const dr = r + 15 + Math.sin(t * 2 + i) * 8;
        const dx = cx + Math.cos(a) * dr;
        const dy = cy + Math.sin(a) * dr * 0.6;
        ctx.beginPath();
        ctx.arc(dx, dy, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(138,92,246,${0.3 + Math.sin(t + i) * 0.2})`;
        ctx.fill();
      }
      // Lightbulb icon above
      ctx.font = '20px sans-serif';
      ctx.fillStyle = `rgba(138,92,246,${0.5 + Math.sin(t * 3) * 0.3})`;
      ctx.textAlign = 'center';
      ctx.fillText('💡', cx, cy - r - 12);
    })();
  }

  // Design - blueprint grid with shapes
  const c2 = document.getElementById('processCanvas2');
  if (c2) {
    const ctx = c2.getContext('2d');
    const W = c2.width = c2.parentElement.clientWidth;
    const H = c2.height = 160;
    (function draw() {
      requestAnimationFrame(draw);
      const t = Date.now() * 0.001;
      ctx.clearRect(0, 0, W, H);
      // Blueprint grid
      ctx.strokeStyle = 'rgba(6,214,160,0.08)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < W; x += 20) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      // Animated drawing shapes
      const cx = W / 2, cy = H / 2;
      // Rectangle being drawn
      const progress1 = (Math.sin(t * 0.8) + 1) / 2;
      ctx.strokeStyle = 'rgba(6,214,160,0.6)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = -t * 20;
      ctx.strokeRect(cx - 50, cy - 30, 100 * progress1, 60 * progress1);
      // Circle being drawn
      ctx.beginPath();
      ctx.arc(cx - 60, cy - 10, 25, 0, Math.PI * 2 * ((Math.sin(t * 0.6) + 1) / 2));
      ctx.stroke();
      // Triangle
      ctx.beginPath();
      const tp = (Math.sin(t * 0.7 + 1) + 1) / 2;
      ctx.moveTo(cx + 40, cy - 30);
      ctx.lineTo(cx + 40 + 40 * tp, cy + 30);
      ctx.lineTo(cx + 40 - 40 * tp, cy + 30);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      // Dimension lines
      ctx.strokeStyle = 'rgba(6,214,160,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 55, cy + 40);
      ctx.lineTo(cx + 55, cy + 40);
      ctx.stroke();
      ctx.font = '10px monospace';
      ctx.fillStyle = 'rgba(6,214,160,0.5)';
      ctx.textAlign = 'center';
      ctx.fillText('110px', cx, cy + 52);
    })();
  }

  // Development - code compilation
  const c3 = document.getElementById('processCanvas3');
  if (c3) {
    const ctx = c3.getContext('2d');
    const W = c3.width = c3.parentElement.clientWidth;
    const H = c3.height = 160;
    const codeLines = [
      'const app = create();',
      'app.init({ mode: "3d" });',
      'scene.add(model);',
      'renderer.compile();',
      'deploy(production);',
      '// building...',
      'export default App;',
      'mesh.material.set();'
    ];
    let lineIdx = 0, charIdx = 0;
    const displayed = [];
    (function draw() {
      requestAnimationFrame(draw);
      const t = Date.now() * 0.001;
      ctx.clearRect(0, 0, W, H);
      // Terminal background
      ctx.fillStyle = 'rgba(12,12,26,0.5)';
      ctx.beginPath();
      ctx.roundRect(10, 5, W - 20, H - 10, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(247,37,133,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 5, W - 20, H - 10, 8);
      ctx.stroke();
      // Terminal dots
      ctx.fillStyle = '#f72585'; ctx.beginPath(); ctx.arc(24, 18, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(36, 18, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#06d6a0'; ctx.beginPath(); ctx.arc(48, 18, 4, 0, Math.PI * 2); ctx.fill();
      // Typing
      if (Math.floor(t * 15) % 2 === 0 && displayed.length < 6) {
        const currentLine = codeLines[lineIdx % codeLines.length];
        charIdx++;
        if (charIdx >= currentLine.length) {
          displayed.push(currentLine);
          lineIdx++;
          charIdx = 0;
          if (displayed.length > 5) displayed.shift();
        }
      }
      ctx.font = '11px monospace';
      ctx.textAlign = 'left';
      for (let i = 0; i < displayed.length; i++) {
        ctx.fillStyle = i === displayed.length - 1 ? 'rgba(6,214,160,0.9)' : 'rgba(200,200,240,0.5)';
        ctx.fillText('> ' + displayed[i], 20, 40 + i * 20);
      }
      // Cursor blink
      const curLine = codeLines[lineIdx % codeLines.length]?.substring(0, charIdx) || '';
      const blinkOn = Math.sin(t * 6) > 0;
      if (blinkOn) {
        const y = 40 + displayed.length * 20;
        ctx.fillStyle = '#f72585';
        const tw = ctx.measureText('> ' + curLine).width;
        ctx.fillRect(20 + tw, y - 10, 8, 14);
      }
      ctx.fillStyle = 'rgba(200,200,240,0.5)';
      ctx.fillText('> ' + curLine, 20, 40 + displayed.length * 20);
      // Progress bar
      const barY = H - 20;
      ctx.fillStyle = 'rgba(138,92,246,0.1)';
      ctx.beginPath(); ctx.roundRect(20, barY, W - 40, 6, 3); ctx.fill();
      const prog = ((t * 0.1) % 1);
      const grd = ctx.createLinearGradient(20, 0, 20 + (W - 40) * prog, 0);
      grd.addColorStop(0, '#8a5cf6');
      grd.addColorStop(1, '#06d6a0');
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.roundRect(20, barY, (W - 40) * prog, 6, 3); ctx.fill();
    })();
  }
})();

// ============ SHOWCASE 3D CANVAS ============
(function initShowcaseScene() {
  const container = document.getElementById('showcaseCanvas');
  if (!container || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(4, 3, 6);
  camera.lookAt(0, 1, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const size = container.clientWidth;
  renderer.setSize(size, size);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  // Lights
  scene.add(new THREE.AmbientLight(0x8a5cf6, 0.4));
  const dirLight = new THREE.DirectionalLight(0xffffff, 1);
  dirLight.position.set(5, 8, 5);
  dirLight.castShadow = true;
  scene.add(dirLight);
  const accent = new THREE.PointLight(0x06d6a0, 1.5, 20);
  accent.position.set(-3, 4, 2);
  scene.add(accent);

  // Ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ color: 0x0c0c1a, metalness: 0.5, roughness: 0.8 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Grid
  const grid = new THREE.GridHelper(20, 40, 0x8a5cf6, 0x1a1a3a);
  grid.position.y = 0.01;
  scene.add(grid);

  // Modern building complex
  const buildingGroup = new THREE.Group();
  scene.add(buildingGroup);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x4488ff, metalness: 0.2, roughness: 0.1,
    transparent: true, opacity: 0.5, transmission: 0.3,
    side: THREE.DoubleSide
  });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x888899, metalness: 0.3, roughness: 0.7 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x8a5cf6, emissive: 0x8a5cf6, emissiveIntensity: 0.3, metalness: 0.5, roughness: 0.3 });

  // Main tower
  const mainTower = new THREE.Mesh(new THREE.BoxGeometry(1.5, 5, 1.5), glassMat);
  mainTower.position.set(0, 2.5, 0);
  mainTower.castShadow = true;
  buildingGroup.add(mainTower);

  // Tower floors
  for (let i = 0; i < 10; i++) {
    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 1.6), concreteMat);
    floor.position.set(0, i * 0.5 + 0.25, 0);
    buildingGroup.add(floor);
  }

  // Side building left
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(2, 3, 1.2), glassMat.clone());
  sideL.position.set(-2.2, 1.5, 0.5);
  sideL.castShadow = true;
  buildingGroup.add(sideL);

  // Side building right (L-shaped base)
  const sideR1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2, 1.5), glassMat.clone());
  sideR1.position.set(2, 1, -0.3);
  sideR1.castShadow = true;
  buildingGroup.add(sideR1);
  const sideR2 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3.5, 0.8), glassMat.clone());
  sideR2.position.set(2.5, 1.75, -0.3);
  sideR2.castShadow = true;
  buildingGroup.add(sideR2);

  // Skybridge
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.3, 0.5), accentMat);
  bridge.position.set(-1, 3, 0.3);
  buildingGroup.add(bridge);

  // Rooftop features
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8), concreteMat);
  antenna.position.set(0, 5.75, 0);
  buildingGroup.add(antenna);
  const antennaLight = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf72585 }));
  antennaLight.position.set(0, 6.5, 0);
  buildingGroup.add(antennaLight);

  // Trees
  for (let i = 0; i < 6; i++) {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.4, 6), new THREE.MeshStandardMaterial({ color: 0x4a3728 }));
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 8), new THREE.MeshStandardMaterial({ color: 0x2a8a5c, emissive: 0x06d6a0, emissiveIntensity: 0.1 }));
    const angle = (i / 6) * Math.PI * 2;
    const dist = 3.5 + Math.random();
    trunk.position.set(Math.cos(angle) * dist, 0.2, Math.sin(angle) * dist);
    canopy.position.set(trunk.position.x, 0.55, trunk.position.z);
    buildingGroup.add(trunk, canopy);
  }

  // Edges for all buildings
  buildingGroup.children.forEach(child => {
    if (child.isMesh && child.geometry.type === 'BoxGeometry') {
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(child.geometry),
        new THREE.LineBasicMaterial({ color: 0x8a5cf6, transparent: true, opacity: 0.3 })
      );
      edges.position.copy(child.position);
      edges.rotation.copy(child.rotation);
      edges.scale.copy(child.scale);
      buildingGroup.add(edges);
    }
  });

  // Mouse interaction
  let isDragging = false, prevX = 0;
  container.addEventListener('mousedown', e => { isDragging = true; prevX = e.clientX; });
  window.addEventListener('mouseup', () => isDragging = false);
  container.addEventListener('mousemove', e => {
    if (isDragging) {
      buildingGroup.rotation.y += (e.clientX - prevX) * 0.01;
      prevX = e.clientX;
    }
  });
  container.addEventListener('touchstart', e => { isDragging = true; prevX = e.touches[0].clientX; });
  container.addEventListener('touchend', () => isDragging = false);
  container.addEventListener('touchmove', e => {
    if (isDragging) {
      buildingGroup.rotation.y += (e.touches[0].clientX - prevX) * 0.01;
      prevX = e.touches[0].clientX;
      e.preventDefault();
    }
  }, { passive: false });

  function animate() {
    requestAnimationFrame(animate);
    const t = Date.now() * 0.001;
    if (!isDragging) buildingGroup.rotation.y += 0.004;
    antennaLight.material.opacity = 0.5 + Math.sin(t * 4) * 0.5;
    accent.intensity = 1 + Math.sin(t * 2) * 0.5;
    renderer.render(scene, camera);
  }
  animate();

  // Resize
  new ResizeObserver(() => {
    const s = container.clientWidth;
    renderer.setSize(s, s);
    camera.aspect = 1;
    camera.updateProjectionMatrix();
  }).observe(container);
})();

// ============ GALLERY CANVASES ============
(function initGallery() {
  const configs = [
    { id: 'galleryCanvas1', draw: drawModernHouse },
    { id: 'galleryCanvas2', draw: drawSkyscraper },
    { id: 'galleryCanvas3', draw: drawLandscape },
    { id: 'galleryCanvas4', draw: drawInterior },
    { id: 'galleryCanvas5', draw: drawBridge },
    { id: 'galleryCanvas6', draw: drawMuseum }
  ];

  configs.forEach(cfg => {
    const canvas = document.getElementById(cfg.id);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width = canvas.parentElement.clientWidth;
    const H = canvas.height = canvas.parentElement.clientHeight || 240;
    (function loop() { requestAnimationFrame(loop); cfg.draw(ctx, W, H, Date.now() * 0.001); })();
  });

  function drawModernHouse(ctx, W, H, t) {
    ctx.clearRect(0, 0, W, H);
    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#0a0a2e'); sky.addColorStop(1, '#1a1a4a');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    // Stars
    for (let i = 0; i < 20; i++) {
      const sx = (i * 73.7 + 10) % W, sy = (i * 37.3 + 5) % (H * 0.4);
      ctx.fillStyle = `rgba(255,255,255,${0.3 + Math.sin(t * 2 + i) * 0.2})`;
      ctx.fillRect(sx, sy, 1.5, 1.5);
    }
    const gY = H * 0.65;
    // Ground
    ctx.fillStyle = '#0d1a0d'; ctx.fillRect(0, gY, W, H - gY);
    // House body
    const hx = W * 0.25, hw = W * 0.5, hh = H * 0.3;
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(hx, gY - hh, hw, hh);
    // Roof (flat modern)
    ctx.fillStyle = '#2a2a4a';
    ctx.fillRect(hx - 10, gY - hh - 8, hw + 20, 8);
    // Windows with glow
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const wx = hx + 20 + c * (hw / 3 - 5);
        const wy = gY - hh + 15 + r * (hh / 2 - 5);
        const glow = 0.3 + Math.sin(t * 2 + r * 3 + c) * 0.2;
        ctx.fillStyle = `rgba(138,92,246,${glow})`;
        ctx.shadowColor = '#8a5cf6'; ctx.shadowBlur = 12;
        ctx.fillRect(wx, wy, hw / 3 - 20, hh / 2 - 20);
        ctx.shadowBlur = 0;
      }
    }
    // Pool
    const px = hx + hw + 15, pw = W - px - 20;
    ctx.fillStyle = `rgba(6,214,160,${0.2 + Math.sin(t * 1.5) * 0.1})`;
    ctx.fillRect(px, gY + 10, pw, 25);
    // Path
    ctx.fillStyle = '#2a2a3a';
    ctx.fillRect(hx + hw / 2 - 10, gY, 20, H - gY);
  }

  function drawSkyscraper(ctx, W, H, t) {
    ctx.clearRect(0, 0, W, H);
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#06060e'); sky.addColorStop(1, '#151530');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    const gY = H * 0.85;
    ctx.fillStyle = '#0a0a1a'; ctx.fillRect(0, gY, W, H - gY);
    // Background buildings
    for (let i = 0; i < 8; i++) {
      const bw = 15 + Math.random() * 25;
      const bh = 40 + i * 15;
      ctx.fillStyle = `rgba(20,20,40,${0.5 + i * 0.05})`;
      ctx.fillRect(i * (W / 8) + 5, gY - bh, bw, bh);
    }
    // Main tower
    const tw = W * 0.18, tx = W * 0.41;
    const th = H * 0.7;
    ctx.fillStyle = '#1e1e3e';
    ctx.fillRect(tx, gY - th, tw, th);
    // Glass panels
    for (let r = 0; r < 20; r++) {
      for (let c = 0; c < 2; c++) {
        const wy = gY - th + 8 + r * (th / 20);
        const wx = tx + 4 + c * (tw / 2);
        const glow = Math.sin(t * 1.5 + r * 0.3 + c * 2) > 0.3 ? 0.5 : 0.1;
        ctx.fillStyle = `rgba(138,92,246,${glow})`;
        ctx.fillRect(wx, wy, tw / 2 - 6, th / 20 - 4);
      }
    }
    // Spire
    ctx.strokeStyle = '#8a5cf6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(tx + tw / 2, gY - th); ctx.lineTo(tx + tw / 2, gY - th - 30); ctx.stroke();
    // Beacon
    ctx.beginPath(); ctx.arc(tx + tw / 2, gY - th - 30, 3 + Math.sin(t * 4) * 2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(247,37,133,${0.5 + Math.sin(t * 4) * 0.5})`; ctx.fill();
    // Spotlight beams
    ctx.globalAlpha = 0.05;
    ctx.fillStyle = '#8a5cf6';
    ctx.beginPath();
    ctx.moveTo(tx + tw / 2, gY - th - 30);
    ctx.lineTo(tx + tw / 2 - 80, 0);
    ctx.lineTo(tx + tw / 2 - 60, 0);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function drawLandscape(ctx, W, H, t) {
    ctx.clearRect(0, 0, W, H);
    // Sunset sky
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#1a0a2e'); sky.addColorStop(0.4, '#4a1a5e');
    sky.addColorStop(0.7, '#d4508a'); sky.addColorStop(1, '#f4a460');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    // Sun
    const sunY = H * 0.45 + Math.sin(t * 0.3) * 5;
    const sunGrad = ctx.createRadialGradient(W * 0.7, sunY, 0, W * 0.7, sunY, 50);
    sunGrad.addColorStop(0, 'rgba(255,200,100,0.8)'); sunGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(W * 0.5, sunY - 50, W * 0.4, 100);
    ctx.beginPath(); ctx.arc(W * 0.7, sunY, 25, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd080'; ctx.fill();
    // Mountains
    ctx.fillStyle = '#2a1a3e';
    ctx.beginPath(); ctx.moveTo(0, H * 0.6);
    ctx.lineTo(W * 0.2, H * 0.35); ctx.lineTo(W * 0.4, H * 0.5);
    ctx.lineTo(W * 0.6, H * 0.3); ctx.lineTo(W * 0.8, H * 0.45);
    ctx.lineTo(W, H * 0.55); ctx.lineTo(W, H); ctx.lineTo(0, H);
    ctx.fill();
    // Hills
    ctx.fillStyle = '#1a0d2e';
    ctx.beginPath(); ctx.moveTo(0, H * 0.7);
    for (let x = 0; x <= W; x += 5) {
      ctx.lineTo(x, H * 0.7 + Math.sin(x * 0.02 + t * 0.5) * 15);
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    // Trees
    for (let i = 0; i < 10; i++) {
      const tx2 = i * (W / 10) + 10;
      const ty = H * 0.7 + Math.sin(tx2 * 0.02 + t * 0.5) * 15 - 5;
      ctx.fillStyle = '#0d1a0d';
      ctx.beginPath(); ctx.moveTo(tx2, ty); ctx.lineTo(tx2 + 8, ty + 20); ctx.lineTo(tx2 - 8, ty + 20); ctx.fill();
    }
    // Water
    ctx.fillStyle = `rgba(100,60,150,${0.3 + Math.sin(t) * 0.1})`;
    ctx.fillRect(0, H * 0.82, W, H * 0.18);
    // Water shimmer
    for (let i = 0; i < 8; i++) {
      const sx = (i * W / 8) + Math.sin(t + i) * 10;
      ctx.strokeStyle = `rgba(255,200,150,${0.1 + Math.sin(t * 2 + i) * 0.05})`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(sx, H * 0.85 + i * 3); ctx.lineTo(sx + 30, H * 0.85 + i * 3); ctx.stroke();
    }
  }

  function drawInterior(ctx, W, H, t) {
    ctx.clearRect(0, 0, W, H);
    // Room
    ctx.fillStyle = '#0e0e1e'; ctx.fillRect(0, 0, W, H);
    // Floor
    const floorY = H * 0.65;
    ctx.fillStyle = '#1a1a2a';
    ctx.beginPath(); ctx.moveTo(0, floorY); ctx.lineTo(W, floorY);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    // Floor tiles (perspective)
    ctx.strokeStyle = 'rgba(138,92,246,0.1)';
    for (let i = 0; i < 10; i++) {
      const y = floorY + i * (H - floorY) / 10;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    // Vanishing point lines
    const vx = W * 0.5, vy = H * 0.3;
    ctx.strokeStyle = 'rgba(138,92,246,0.05)';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(i * (W / 7), H); ctx.stroke();
    }
    // Back wall accent
    ctx.fillStyle = 'rgba(138,92,246,0.08)';
    ctx.fillRect(W * 0.2, H * 0.15, W * 0.6, floorY - H * 0.15);
    // Art frame
    ctx.strokeStyle = 'rgba(138,92,246,0.4)'; ctx.lineWidth = 2;
    ctx.strokeRect(W * 0.35, H * 0.2, W * 0.3, H * 0.25);
    // Art content (animated gradient)
    const artGrad = ctx.createLinearGradient(W * 0.35, 0, W * 0.65, 0);
    artGrad.addColorStop((Math.sin(t) + 1) / 2, 'rgba(138,92,246,0.3)');
    artGrad.addColorStop(1, 'rgba(6,214,160,0.3)');
    ctx.fillStyle = artGrad;
    ctx.fillRect(W * 0.36, H * 0.21, W * 0.28, H * 0.23);
    // Furniture - sofa
    ctx.fillStyle = '#2a2a4a';
    ctx.beginPath(); ctx.roundRect(W * 0.15, floorY - 30, W * 0.35, 28, 6); ctx.fill();
    ctx.fillStyle = '#3a3a5a';
    ctx.beginPath(); ctx.roundRect(W * 0.15, floorY - 40, W * 0.35, 12, [6, 6, 0, 0]); ctx.fill();
    // Lamp
    ctx.strokeStyle = '#8a5cf6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W * 0.75, floorY); ctx.lineTo(W * 0.75, floorY - 60); ctx.stroke();
    ctx.beginPath(); ctx.arc(W * 0.75, floorY - 63, 15, Math.PI, Math.PI * 2);
    ctx.strokeStyle = 'rgba(138,92,246,0.6)'; ctx.stroke();
    // Lamp glow
    ctx.beginPath(); ctx.arc(W * 0.75, floorY - 55, 30, 0, Math.PI * 2);
    const lampGlow = ctx.createRadialGradient(W * 0.75, floorY - 55, 0, W * 0.75, floorY - 55, 30);
    lampGlow.addColorStop(0, `rgba(138,92,246,${0.15 + Math.sin(t * 2) * 0.05})`);
    lampGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = lampGlow; ctx.fill();
    // Table
    ctx.fillStyle = '#2a2a3a';
    ctx.fillRect(W * 0.55, floorY - 18, W * 0.15, 4);
    ctx.fillRect(W * 0.57, floorY - 14, 3, 14);
    ctx.fillRect(W * 0.67, floorY - 14, 3, 14);
  }

  function drawBridge(ctx, W, H, t) {
    ctx.clearRect(0, 0, W, H);
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#060610'); sky.addColorStop(1, '#151535');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    // Stars
    for (let i = 0; i < 25; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.2 + Math.sin(t + i * 0.8) * 0.15})`;
      ctx.fillRect((i * 97.3) % W, (i * 41.7) % (H * 0.4), 1.5, 1.5);
    }
    const waterY = H * 0.6;
    // Water
    ctx.fillStyle = 'rgba(10,10,40,0.8)'; ctx.fillRect(0, waterY, W, H - waterY);
    // Bridge deck
    const deckY = waterY - 20;
    ctx.fillStyle = '#2a2a4a';
    ctx.fillRect(0, deckY, W, 12);
    // Bridge cables (suspension)
    const towerH = 80;
    ctx.strokeStyle = 'rgba(138,92,246,0.5)'; ctx.lineWidth = 3;
    // Left tower
    ctx.fillStyle = '#3a3a5a';
    ctx.fillRect(W * 0.25 - 6, deckY - towerH, 12, towerH);
    // Right tower
    ctx.fillRect(W * 0.75 - 6, deckY - towerH, 12, towerH);
    // Main cables
    ctx.beginPath(); ctx.moveTo(0, deckY);
    ctx.quadraticCurveTo(W * 0.25, deckY - towerH, W * 0.5, deckY - 15);
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W * 0.5, deckY - 15);
    ctx.quadraticCurveTo(W * 0.75, deckY - towerH, W, deckY);
    ctx.stroke();
    // Vertical cables
    ctx.strokeStyle = 'rgba(138,92,246,0.2)'; ctx.lineWidth = 1;
    for (let i = 1; i < 12; i++) {
      const x = i * (W / 12);
      const cableTop = deckY - 15 - Math.abs(x - W / 2) * 0.3;
      ctx.beginPath(); ctx.moveTo(x, cableTop); ctx.lineTo(x, deckY); ctx.stroke();
    }
    // Water reflections
    for (let i = 0; i < 15; i++) {
      const rx = (i * W / 15) + Math.sin(t * 2 + i) * 5;
      const ry = waterY + 10 + i * 3;
      ctx.strokeStyle = `rgba(138,92,246,${0.08 + Math.sin(t + i) * 0.04})`;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + 20 + Math.sin(t + i) * 10, ry); ctx.stroke();
    }
    // Cars on bridge (animated)
    const carX = (t * 40) % (W + 40) - 20;
    ctx.fillStyle = '#f72585'; ctx.fillRect(carX, deckY - 6, 12, 5);
    const carX2 = W - ((t * 30 + 100) % (W + 40)) + 20;
    ctx.fillStyle = '#06d6a0'; ctx.fillRect(carX2, deckY - 6, 12, 5);
    // Headlights
    ctx.fillStyle = `rgba(255,255,200,${0.3 + Math.sin(t * 4) * 0.15})`;
    ctx.fillRect(carX + 12, deckY - 5, 4, 3);
    ctx.fillRect(carX2 - 4, deckY - 5, 4, 3);
  }

  function drawMuseum(ctx, W, H, t) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#08081a'; ctx.fillRect(0, 0, W, H);
    const gY = H * 0.7;
    // Ground
    ctx.fillStyle = '#0d0d1d'; ctx.fillRect(0, gY, W, H - gY);
    // Museum building - curved roof
    const mx = W * 0.15, mw = W * 0.7, mh = H * 0.4;
    ctx.fillStyle = '#1a1a30';
    ctx.beginPath();
    ctx.moveTo(mx, gY); ctx.lineTo(mx, gY - mh * 0.7);
    ctx.quadraticCurveTo(mx + mw / 2, gY - mh * 1.3, mx + mw, gY - mh * 0.7);
    ctx.lineTo(mx + mw, gY); ctx.fill();
    // Glass facade
    ctx.fillStyle = `rgba(138,92,246,${0.1 + Math.sin(t) * 0.05})`;
    ctx.fillRect(mx + mw * 0.1, gY - mh * 0.5, mw * 0.8, mh * 0.45);
    // Columns
    ctx.fillStyle = '#2a2a4a';
    for (let i = 0; i < 5; i++) {
      const cx = mx + mw * 0.15 + i * (mw * 0.7 / 4);
      ctx.fillRect(cx - 3, gY - mh * 0.6, 6, mh * 0.6);
    }
    // Entry
    ctx.fillStyle = 'rgba(6,214,160,0.15)';
    ctx.fillRect(mx + mw / 2 - 15, gY - 35, 30, 35);
    // Steps
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = '#2a2a3a';
      ctx.fillRect(mx + mw / 2 - 25 - i * 5, gY + i * 4, 50 + i * 10, 4);
    }
    // Rotating spotlight
    ctx.save();
    ctx.globalAlpha = 0.06;
    ctx.translate(mx + mw / 2, gY - mh);
    ctx.rotate(Math.sin(t * 0.5) * 0.5);
    ctx.fillStyle = '#8a5cf6';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, -200); ctx.lineTo(60, -200); ctx.fill();
    ctx.restore();
    // Floating art pieces
    for (let i = 0; i < 3; i++) {
      const ax = mx + mw * 0.25 + i * (mw * 0.25);
      const ay = gY - mh * 0.3 + Math.sin(t + i * 2) * 5;
      ctx.strokeStyle = `rgba(247,37,133,${0.3 + Math.sin(t * 2 + i) * 0.15})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (i === 0) { ctx.arc(ax, ay, 10, 0, Math.PI * 2); }
      else if (i === 1) { ctx.rect(ax - 8, ay - 8, 16, 16); }
      else { ctx.moveTo(ax, ay - 10); ctx.lineTo(ax + 10, ay + 8); ctx.lineTo(ax - 10, ay + 8); ctx.closePath(); }
      ctx.stroke();
    }
    // Landscaping
    for (let i = 0; i < 6; i++) {
      const tx = i < 3 ? mx - 15 + i * 20 : mx + mw - 25 + (i - 3) * 20;
      ctx.fillStyle = 'rgba(6,214,160,0.15)';
      ctx.beginPath(); ctx.arc(tx, gY - 3, 8 + Math.sin(t + i) * 2, 0, Math.PI * 2); ctx.fill();
    }
  }
})();
