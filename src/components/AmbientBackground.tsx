import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function createParticleSprite(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(251, 146, 60, 0.65)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createOrbitalSculpture(
  silverMat: THREE.MeshPhysicalMaterial,
  copperMat: THREE.MeshPhysicalMaterial,
  glassMat: THREE.MeshPhysicalMaterial,
): THREE.Group {
  const group = new THREE.Group();

  // 1. Primary faceted core
  const coreGeo = new THREE.IcosahedronGeometry(0.68, 0);
  const coreMesh = new THREE.Mesh(coreGeo, glassMat);
  coreMesh.castShadow = true;
  group.add(coreMesh);

  // 2. Inner brushed titanium ring
  const innerRingGeo = new THREE.TorusGeometry(1.06, 0.055, 18, 64);
  const innerRing = new THREE.Mesh(innerRingGeo, silverMat);
  innerRing.rotation.x = Math.PI / 3;
  innerRing.rotation.y = Math.PI / 6;
  innerRing.castShadow = true;
  group.add(innerRing);

  // 3. Outer anodized copper orbital arc
  const outerRingGeo = new THREE.TorusGeometry(1.38, 0.042, 16, 72);
  const outerRing = new THREE.Mesh(outerRingGeo, copperMat);
  outerRing.rotation.x = -Math.PI / 4;
  outerRing.rotation.z = Math.PI / 5;
  group.add(outerRing);

  // 4. Orbiting polished copper satellite node
  const nodeGeo = new THREE.SphereGeometry(0.14, 24, 24);
  const node = new THREE.Mesh(nodeGeo, copperMat);
  node.position.set(1.38, 0, 0);
  outerRing.add(node);

  return group;
}

export function AmbientBackground() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf3f6fa);
    scene.fog = new THREE.FogExp2(0xf3f6fa, 0.036);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      80,
    );
    camera.position.set(0, 1.35, 11.2);
    camera.lookAt(0, 0.1, 0);

    // Studio Environment Reflection Map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point Studio Lighting + Warm Copper Highlight
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd8e0ec, 1.25);
    hemiLight.position.set(0, 14, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4ea, 1.45);
    keyLight.position.set(6.5, 9.5, 7.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe2e8f0, 0.9);
    rimLight.position.set(-7, 4, -6);
    scene.add(rimLight);

    const copperPulseLight = new THREE.PointLight(0xea580c, 2.1, 18, 1.4);
    copperPulseLight.position.set(0, 2.2, 4.5);
    scene.add(copperPulseLight);

    // Calibrated PBR Materials
    const pearlWaveMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.34,
      metalness: 0.08,
      clearcoat: 0.65,
      clearcoatRoughness: 0.25,
    });

    const wireGridMat = new THREE.MeshBasicMaterial({
      color: 0xcbd5e1,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });

    const brushedSilverMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.2,
      anisotropy: 0.75,
      clearcoat: 0.4,
    });

    const copperMat = new THREE.MeshPhysicalMaterial({
      color: 0xea580c,
      metalness: 0.85,
      roughness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });

    const prismGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbe4f0,
      metalness: 0.65,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.7,
      roughness: 0.22,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.78,
    });

    // 1. Undulating Architectural Wave Surface + Contour Wireframe
    const waveGeo = new THREE.PlaneGeometry(34, 20, 40, 26);
    waveGeo.rotateX(-Math.PI / 2.2);
    const waveBasePositions = new Float32Array(
      (waveGeo.attributes.position as THREE.BufferAttribute).array,
    );

    const waveSurface = new THREE.Mesh(waveGeo, pearlWaveMat);
    waveSurface.position.set(0, -3.15, -3.5);
    waveSurface.receiveShadow = !isSoftwareGl;
    scene.add(waveSurface);

    const waveWire = new THREE.Mesh(waveGeo, wireGridMat);
    waveWire.position.set(0, -3.11, -3.5);
    scene.add(waveWire);

    // 2. Flanking Composite Procedural Orbital Sculptures
    const leftSculpture = createOrbitalSculpture(
      brushedSilverMat,
      copperMat,
      prismGlassMat,
    );
    leftSculpture.position.set(-5.6, 1.35, -2.4);
    leftSculpture.scale.setScalar(1.02);
    scene.add(leftSculpture);

    const rightSculpture = createOrbitalSculpture(
      brushedSilverMat,
      copperMat,
      prismGlassMat,
    );
    rightSculpture.position.set(5.7, -0.55, -2.1);
    rightSculpture.scale.setScalar(0.95);
    scene.add(rightSculpture);

    // 3. Sweeping Architectural Ribbons (framed low/wide so they never cross header typography)
    const ribbonCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-12, -1.35, -5.8),
      new THREE.Vector3(-5.0, -2.35, -4.4),
      new THREE.Vector3(3.4, -1.65, -4.9),
      new THREE.Vector3(12.0, -2.55, -6.2),
    ]);
    const ribbonGeo1 = new THREE.TubeGeometry(ribbonCurve1, 72, 0.042, 10, false);
    const ribbonMesh1 = new THREE.Mesh(ribbonGeo1, copperMat);
    scene.add(ribbonMesh1);

    const ribbonCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-11.5, -2.6, -5.0),
      new THREE.Vector3(-3.8, -1.5, -5.4),
      new THREE.Vector3(4.5, -2.65, -4.2),
      new THREE.Vector3(11.8, -1.1, -5.8),
    ]);
    const ribbonGeo2 = new THREE.TubeGeometry(ribbonCurve2, 72, 0.055, 10, false);
    const ribbonMesh2 = new THREE.Mesh(ribbonGeo2, ribbonMat);
    scene.add(ribbonMesh2);

    // 4. InstancedMesh of 42 Floating Precision Prisms
    const PRISM_COUNT = 42;
    const prismGeo = new THREE.OctahedronGeometry(0.24, 0);
    const prismInstancedMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.42,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });
    const prismMesh = new THREE.InstancedMesh(
      prismGeo,
      prismInstancedMat,
      PRISM_COUNT,
    );
    prismMesh.frustumCulled = false;

    const prismSeeds = Array.from({ length: PRISM_COUNT }, (_, i) => {
      const angle = (i / PRISM_COUNT) * Math.PI * 2;
      const radius = 4.2 + (i % 7) * 1.15;
      return {
        baseX: Math.cos(angle) * radius * 1.45,
        baseY: ((i % 9) - 4) * 0.72,
        baseZ: -2.2 - (i % 6) * 1.35,
        scale: 0.55 + (i % 5) * 0.22,
        speed: 0.35 + (i % 4) * 0.15,
        phase: i * 0.73,
      };
    });

    const paletteHex = [0xffffff, 0xe2e8f0, 0xcbd5e1, 0xfdba74, 0xea580c];
    for (let i = 0; i < PRISM_COUNT; i++) {
      _color.setHex(paletteHex[i % paletteHex.length]);
      prismMesh.setColorAt(i, _color);
    }
    if (prismMesh.instanceColor) prismMesh.instanceColor.needsUpdate = true;
    scene.add(prismMesh);

    // 5. Atmospheric Floating Particles
    const PARTICLE_COUNT = 160;
    const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particlePositions[i * 3] = ((i * 37) % 24) - 12;
      particlePositions[i * 3 + 1] = ((i * 53) % 14) - 7;
      particlePositions[i * 3 + 2] = -((i * 19) % 10) - 0.8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3),
    );
    const particleTex = createParticleSprite();
    const particleMat = new THREE.PointsMaterial({
      size: 0.18,
      map: particleTex,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tracking for smooth 3D camera parallax
    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
      );
    };
    window.addEventListener('resize', handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    const handleContextRestored = () => {
      setWebglReady(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored,
    );

    let frameId = 0;
    let disposed = false;
    const startTime = performance.now();
    let lastTime = startTime;

    function updateScene(elapsed: number, delta: number) {
      // Smooth wave displacement
      const posAttr = waveGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = waveBasePositions[i * 3];
        const by = waveBasePositions[i * 3 + 1];
        const bz = waveBasePositions[i * 3 + 2];
        const wave =
          Math.sin(bx * 0.36 + elapsed * 0.85) * 0.34 +
          Math.cos(bz * 0.44 + elapsed * 0.65) * 0.24;
        posAttr.setY(i, by + wave);
      }
      posAttr.needsUpdate = true;
      waveGeo.computeVertexNormals();

      // Composite orbital sculptures rotation & gentle hover
      leftSculpture.rotation.y = elapsed * 0.28;
      leftSculpture.rotation.x = Math.sin(elapsed * 0.4) * 0.16;
      leftSculpture.position.y = 1.35 + Math.sin(elapsed * 0.7) * 0.24;
      leftSculpture.children[1].rotation.z = elapsed * 0.45;
      leftSculpture.children[2].rotation.y = -elapsed * 0.55;

      rightSculpture.rotation.y = -elapsed * 0.24;
      rightSculpture.rotation.z = Math.cos(elapsed * 0.35) * 0.14;
      rightSculpture.position.y = -0.55 + Math.cos(elapsed * 0.65) * 0.22;
      rightSculpture.children[1].rotation.x = -elapsed * 0.42;
      rightSculpture.children[2].rotation.y = elapsed * 0.5;

      // Sweeping ribbon breath
      ribbonMesh1.position.y = Math.sin(elapsed * 0.45) * 0.16;
      ribbonMesh2.position.y = Math.cos(elapsed * 0.4) * 0.14;

      // Floating prisms
      for (let i = 0; i < PRISM_COUNT; i++) {
        const seed = prismSeeds[i];
        _dummy.position.set(
          seed.baseX + Math.sin(elapsed * seed.speed + seed.phase) * 0.25,
          seed.baseY + Math.cos(elapsed * seed.speed * 1.1 + seed.phase) * 0.32,
          seed.baseZ,
        );
        _dummy.rotation.set(
          elapsed * seed.speed * 0.6 + seed.phase,
          elapsed * seed.speed * 0.8,
          seed.phase * 0.5,
        );
        _dummy.scale.setScalar(seed.scale);
        _dummy.updateMatrix();
        prismMesh.setMatrixAt(i, _dummy.matrix);
      }
      prismMesh.instanceMatrix.needsUpdate = true;

      // Particle gentle upward drift
      particles.rotation.y = elapsed * 0.03;
      particles.position.y = Math.sin(elapsed * 0.3) * 0.25;

      // Dynamic copper highlight drift
      copperPulseLight.position.x = Math.sin(elapsed * 0.55) * 4.5 + pointerX * 2.0;
      copperPulseLight.position.y = 2.0 + Math.cos(elapsed * 0.45) * 0.9 - pointerY * 1.2;

      // Smooth damped camera parallax
      const targetCamX = pointerX * 0.55;
      const targetCamY = 1.35 - pointerY * 0.35;
      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        targetCamX,
        4.5,
        delta,
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        targetCamY,
        4.5,
        delta,
      );
      camera.lookAt(0, 0.1, 0);
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    // Initial render
    updateScene(0, 0.016);
    renderer.render(scene, camera);

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;
      updateScene(elapsed, delta);
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    if (!prefersReduced) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored,
      );

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      particleTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
      style={{
        background:
          'radial-gradient(120% 90% at 50% 0%, #FFFFFF 0%, #F4F6FA 48%, #E9EEF5 100%)',
      }}
    >
      {webglReady && <div ref={mountRef} className="h-full w-full" />}

      {/* Soft studio light top vignette for pristine center legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(62% 58% at 50% 44%, rgba(255, 255, 255, 0.56) 0%, rgba(244, 246, 250, 0.14) 68%, transparent 100%)',
        }}
      />
    </div>
  );
}
