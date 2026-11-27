const startPortfolio = () => {
  const year = document.getElementById('ano');
  if (year) year.textContent = new Date().getFullYear();

  const root = document.documentElement;
  const themeButton = document.getElementById('themeToggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('ariel-portfolio-theme'); } catch {}
  if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  const updateTheme = () => {
    const dark = root.dataset.theme !== 'light';
    if (themeButton) {
      themeButton.setAttribute('aria-label', dark ? 'Ativar modo claro' : 'Ativar modo escuro');
      themeButton.querySelector('.theme-label').textContent = dark ? 'MODO CLARO' : 'MODO ESCURO';
      themeButton.querySelector('.theme-icon').textContent = dark ? '☼' : '☾';
    }
    if (themeMeta) themeMeta.content = dark ? '#090d12' : '#dfe6ea';
  };
  updateTheme();
  themeButton?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('ariel-portfolio-theme', root.dataset.theme); } catch {}
    updateTheme();
  });

  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('navLinks');
  const closeMenu = () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
    nav?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav?.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 650) closeMenu(); });

  const tiles = [...document.querySelectorAll('.tech-cube')];
  const techName = document.getElementById('techName');
  const techDescription = document.getElementById('techDescription');
  const techCounter = document.getElementById('techCounter');
  const detailMark = document.getElementById('detailMark');
  const marks = { Python: 'PY', Flask: 'FL', JavaScript: 'JS', 'HTML & CSS': '</>', PostgreSQL: 'PG', Docker: 'DK', Supabase: 'SB', Linux: 'LX', Ollama: 'AI', 'Flask-SocketIO': 'SIO', WebSockets: 'WS', SQLite: 'SQ', Redis: 'RD', 'Git & GitHub': 'GIT', Kivy: 'KV', Tkinter: 'Tk', Pygame: 'PG', OpenPyXL: 'XL', 'APIs REST': 'API' };
  tiles.forEach((tile, index) => {
    tile.addEventListener('click', () => {
      tiles.forEach((item) => item.classList.toggle('is-active', item === tile));
      techName.textContent = tile.dataset.name;
      techDescription.textContent = tile.dataset.role;
      techCounter.textContent = String(index + 1).padStart(2, '0');
      detailMark.textContent = marks[tile.dataset.name] || 'DEV';
    });
    tile.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const box = tile.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5;
      const y = (event.clientY - box.top) / box.height - .5;
      tile.style.transform = `translateY(-5px) rotateX(${(-y * 9).toFixed(1)}deg) rotateY(${(x * 11).toFixed(1)}deg)`;
    });
    tile.addEventListener('pointerleave', () => { tile.style.transform = ''; });
  });

  // Console and page controls work independently of the 3D scene.
  initNeuralNetwork();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startPortfolio, { once: true });
} else {
  startPortfolio();
}

async function initNeuralNetwork() {
  const stage = document.getElementById('neuralStage');
  const canvas = document.getElementById('neuralCanvas');
  if (!stage || !canvas) return;
  const fallback = document.getElementById('webglFallback');
  const nodeName = document.getElementById('nodeName');
  const nodeDescription = document.getElementById('nodeDescription');
  const motionToggle = document.getElementById('motionToggle');
  const simulationToggle = document.getElementById('simulationToggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  try {
    const [THREE, controlsModule] = await Promise.all([import('three'), import('three/addons/controls/OrbitControls.js')]);
    const { OrbitControls } = controlsModule;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, .1, 100);
    camera.position.set(0, .15, 14);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x080d13, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = .06;
    controls.enablePan = false;
    controls.minDistance = 9;
    controls.maxDistance = 19;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = .42;

    scene.add(new THREE.AmbientLight(0x9aacc0, 1.65));
    const mintLight = new THREE.PointLight(0x31e2b0, 45, 19);
    mintLight.position.set(-3.5, 4, 5);
    scene.add(mintLight);
    const violetLight = new THREE.PointLight(0x7b82ff, 34, 17);
    violetLight.position.set(3, -2, -1);
    scene.add(violetLight);

    const network = new THREE.Group();
    scene.add(network);
    const specs = [
      { x: -5.2, count: 4, label: 'ENTRADA' },
      { x: -2.6, count: 7, label: 'FILTRO / NÓS' },
      { x: 0, count: 1, label: 'MESTRE NEURAL' },
      { x: 2.6, count: 6, label: 'FILTRO / NÓS' },
      { x: 5.2, count: 3, label: 'SAÍDA' }
    ];
    const colorForLayer = [0x62c8ee, 0x31d6aa, 0xa18bff, 0x31d6aa, 0x62c8ee];
    const nodeGeometry = new THREE.IcosahedronGeometry(.145, 2);
    const positions = [];
    const meshes = [];
    const meshByLayer = [];
    const wireMap = new Map();
    const wires = [];
    let seed = 9137;
    const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

    specs.forEach((spec, layerIndex) => {
      const layerPositions = [];
      const layerMeshes = [];
      for (let index = 0; index < spec.count; index += 1) {
        const y = spec.count === 1 ? 0 : 3.15 - (6.3 * index) / (spec.count - 1);
        const position = new THREE.Vector3(spec.x, y, (random() - .5) * 1.4);
        layerPositions.push(position);
        if (layerIndex === 2) continue;
        const material = new THREE.MeshStandardMaterial({ color: colorForLayer[layerIndex], emissive: colorForLayer[layerIndex], emissiveIntensity: .38, roughness: .28, metalness: .2 });
        const node = new THREE.Mesh(nodeGeometry, material);
        node.position.copy(position);
        node.userData = { layerIndex, index, label: `${spec.label} / ${String(index + 1).padStart(2, '0')}`, description: layerIndex === 1 || layerIndex === 3 ? 'Nó de filtragem: sinais aceitos seguem pelo fluxo; sinais filtrados são bloqueados.' : `Ponto da camada ${spec.label.toLowerCase()} no fluxo distribuído.` };
        network.add(node);
        meshes.push(node);
        layerMeshes.push(node);
      }
      positions.push(layerPositions);
      meshByLayer.push(layerMeshes);
    });

    const wireMaterial = new THREE.MeshBasicMaterial({ color: 0x56b5da, transparent: true, opacity: .31, depthWrite: false });
    const wireGeometry = new THREE.CylinderGeometry(.018, .018, 1, 6, 1, true);
    const axis = new THREE.Vector3(0, 1, 0);
    const addWire = (layerIndex, fromIndex, toIndex, start, end) => {
      const direction = new THREE.Vector3().subVectors(end, start);
      const mesh = new THREE.Mesh(wireGeometry, wireMaterial.clone());
      mesh.position.copy(start).add(end).multiplyScalar(.5);
      mesh.quaternion.setFromUnitVectors(axis, direction.clone().normalize());
      mesh.scale.y = direction.length();
      mesh.userData.baseOpacity = .31;
      network.add(mesh);
      const key = `${layerIndex}:${fromIndex}:${toIndex}`;
      wireMap.set(key, mesh);
      wires.push(mesh);
    };
    for (let layerIndex = 0; layerIndex < positions.length - 1; layerIndex += 1) {
      positions[layerIndex].forEach((start, fromIndex) => {
        positions[layerIndex + 1].forEach((end, toIndex) => addWire(layerIndex, fromIndex, toIndex, start, end));
      });
    }

    const core = new THREE.Group();
    const coreMaterial = new THREE.MeshStandardMaterial({ color: 0xb2a5ff, emissive: 0x716bff, emissiveIntensity: 1.35, roughness: .2, metalness: .45 });
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(.62, .15, 160, 18, 2, 3), coreMaterial);
    knot.userData = { label: 'CORE / MESTRE NEURAL', description: 'O Mestre Neural coordena a comunicação entre os nós conectados.' };
    core.add(knot);
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(.93, .017, 8, 96), new THREE.MeshBasicMaterial({ color: 0x70dbff, transparent: true, opacity: .62 }));
    ringA.rotation.set(1.18, .56, .12);
    core.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.13, .012, 8, 96), new THREE.MeshBasicMaterial({ color: 0x9c8cff, transparent: true, opacity: .42 }));
    ringB.rotation.set(2.1, .18, .75);
    core.add(ringB);
    network.add(core);

    const pulseMaterial = new THREE.MeshBasicMaterial({ color: 0x58e9c1, transparent: true, opacity: 1 });
    const pulseGeometry = new THREE.SphereGeometry(.075, 12, 12);
    const pulses = [];
    for (let index = 0; index < 8; index += 1) {
      const entryIndex = index % positions[0].length;
      const filterOne = (index * 2 + 1) % positions[1].length;
      const filterTwo = (index * 3 + 2) % positions[3].length;
      const outputIndex = index % positions[4].length;
      const route = [positions[0][entryIndex], positions[1][filterOne], positions[2][0], positions[3][filterTwo], positions[4][outputIndex]];
      const routeWires = [
        wireMap.get(`0:${entryIndex}:${filterOne}`),
        wireMap.get(`1:${filterOne}:0`),
        wireMap.get(`2:0:${filterTwo}`),
        wireMap.get(`3:${filterTwo}:${outputIndex}`)
      ];
      const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial.clone());
      network.add(pulse);
      pulses.push({ mesh: pulse, route, routeWires, filterOne, filterTwo, offset: index * .48 });
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const pickables = [...meshes, knot];
    let pointerDown = null;
    renderer.domElement.addEventListener('pointerdown', (event) => { pointerDown = { x: event.clientX, y: event.clientY }; });
    renderer.domElement.addEventListener('pointerup', (event) => {
      if (!pointerDown || Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 7) return;
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -((event.clientY - bounds.top) / bounds.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(pickables, false)[0];
      if (hit?.object.userData.label) {
        nodeName.textContent = hit.object.userData.label;
        nodeDescription.textContent = hit.object.userData.description;
      }
    });
    renderer.domElement.addEventListener('pointermove', (event) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -((event.clientY - bounds.top) / bounds.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      renderer.domElement.style.cursor = raycaster.intersectObjects(pickables, false).length ? 'pointer' : 'grab';
    });

    let flowRunning = !reducedMotion;
    let filterCycle = -1;
    const filterState = [[], []];
    const updateFilters = (cycle) => {
      if (filterCycle === cycle) return;
      filterCycle = cycle;
      [1, 3].forEach((layerIndex, filterIndex) => {
        filterState[filterIndex] = meshByLayer[layerIndex].map((node, index) => ((index + cycle + filterIndex) % (filterIndex === 0 ? 3 : 4)) !== (filterIndex === 0 ? 1 : 2));
        meshByLayer[layerIndex].forEach((node, index) => {
          const accepted = filterState[filterIndex][index];
          const color = accepted ? 0x31e3b2 : 0xff637c;
          node.material.color.setHex(color);
          node.material.emissive.setHex(color);
          node.material.emissiveIntensity = accepted ? .9 : .65;
          node.scale.setScalar(accepted ? 1.18 : .9);
          node.userData.description = accepted ? 'Sinal aceito pelo filtro e encaminhado para a próxima etapa.' : 'Sinal bloqueado nesta etapa do fluxo de filtragem.';
        });
      });
    };
    const setMotionLabel = () => {
      motionToggle.setAttribute('aria-pressed', String(controls.autoRotate));
      motionToggle.textContent = controls.autoRotate ? 'PAUSAR GIRO' : 'GIRAR REDE';
    };
    const setFlowLabel = () => {
      simulationToggle.setAttribute('aria-pressed', String(flowRunning));
      simulationToggle.textContent = flowRunning ? 'PAUSAR FLUXO' : 'INICIAR FLUXO';
    };
    setMotionLabel();
    setFlowLabel();
    motionToggle.addEventListener('click', () => { controls.autoRotate = !controls.autoRotate; setMotionLabel(); });
    simulationToggle.addEventListener('click', () => { flowRunning = !flowRunning; setFlowLabel(); });

    const resize = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    let visible = true;
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    visibilityObserver.observe(stage);
    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      if (!visible) return;
      const elapsed = clock.getElapsedTime();
      core.rotation.y = elapsed * .23;
      core.rotation.x = Math.sin(elapsed * .32) * .1;
      ringA.rotation.z = elapsed * .15;
      ringB.rotation.y = -elapsed * .12;
      if (flowRunning) updateFilters(Math.floor(elapsed / 3.2));
      wires.forEach((wire) => { wire.material.opacity = wire.userData.baseOpacity; });
      if (flowRunning) {
        pulses.forEach((item) => {
          const allowedAtFirst = filterState[0][item.filterOne] ?? true;
          const allowedAtSecond = filterState[1][item.filterTwo] ?? true;
          const stopAt = !allowedAtFirst ? 1 : (!allowedAtSecond ? 3 : 4);
          const progress = (elapsed * .72 + item.offset) % 5;
          const segment = Math.min(Math.floor(progress), stopAt - 1);
          const atBlockedNode = stopAt < 4 && progress >= stopAt;
          const localT = atBlockedNode ? 0 : Math.min(progress - segment, 1);
          item.mesh.position.copy(item.route[segment]).lerp(item.route[segment + 1], localT);
          item.mesh.visible = atBlockedNode ? progress < stopAt + .7 : progress < 4.4;
          item.mesh.material.color.setHex(atBlockedNode ? 0xff637c : 0x62f3c8);
          item.mesh.scale.setScalar(atBlockedNode ? 1.5 : 1);
          if (!atBlockedNode && item.routeWires[segment]) item.routeWires[segment].material.opacity = .98;
        });
      }
      controls.update();
      renderer.render(scene, camera);
    });
  } catch {
    fallback.hidden = false;
    canvas.hidden = true;
  }
}
