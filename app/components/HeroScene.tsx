'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AxonEdge {
  a: THREE.Vector3;
  b: THREE.Vector3;
}

interface SynapticPulse {
  edgeIndex: number;
  t: number;
  speed: number;
}

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const startScene = () => {
      if (cancelled || !container) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isMobileViewport = window.innerWidth < 768;

      const getSize = () => ({
        width: Math.max(container.clientWidth || window.innerWidth, 1),
        height: Math.max(container.clientHeight || window.innerHeight, 1)
      });
      const initialSize = getSize();

      const probeCanvas = document.createElement('canvas');
      const hasWebGL = Boolean(
        probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl')
      );
      if (!hasWebGL) {
        return;
      }

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isMobileViewport,
          alpha: true,
          powerPreference: 'high-performance'
        });
      } catch {
        return;
      }

      const scene = new THREE.Scene();
      const getIsLight = () => document.documentElement.classList.contains('light');
      const fog = new THREE.FogExp2(getIsLight() ? 0xf8fafc : 0x06080a, 0.0045);
      scene.fog = fog;

      const camera = new THREE.PerspectiveCamera(
        45,
        initialSize.width / initialSize.height,
        0.1,
        1000
      );
      camera.position.set(0, 0, 72);

      renderer.setSize(initialSize.width, initialSize.height);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.maxWidth = '100%';
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobileViewport ? 1.5 : 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;

      container.appendChild(renderer.domElement);

      const makeRadialTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
          grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
          grad.addColorStop(0.24, 'rgba(255, 255, 255, 0.72)');
          grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.14)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(32, 32, 30, 0, Math.PI * 2);
          ctx.fill();
        }
        return new THREE.CanvasTexture(canvas);
      };

      const nodeTexture = makeRadialTexture();

      // Central 3D connectome cluster of neurons, axonal fibers, and synaptic pulses
      const neuronGroup = new THREE.Group();
      neuronGroup.position.set(0, 0, -14);
      scene.add(neuronGroup);

      const somaCount = isMobileViewport ? 44 : 74;
      const somata: THREE.Vector3[] = [];
      const somaPositions = new Float32Array(somaCount * 3);
      const somaColors = new Float32Array(somaCount * 3);

      const darkPalette = [
        new THREE.Color(0x38bdf8),
        new THREE.Color(0xc084fc),
        new THREE.Color(0x4ade80),
        new THREE.Color(0x818cf8)
      ];
      const lightPalette = [
        new THREE.Color(0x0369a1),
        new THREE.Color(0x6d28d9),
        new THREE.Color(0x047857),
        new THREE.Color(0x1d4ed8)
      ];

      // Deterministic-feeling organic spherical + cortical ribbon distribution
      for (let i = 0; i < somaCount; i++) {
        const theta = i * 2.399963229728653; // Golden angle
        const phi = Math.acos(1 - (2 * (i + 0.5)) / somaCount);
        const radius = (isMobileViewport ? 14 : 18) + (Math.random() - 0.5) * 14;
        const x = Math.sin(phi) * Math.cos(theta) * radius * 1.45;
        const y = Math.cos(phi) * radius * 0.92 + (Math.random() - 0.5) * 4;
        const z = Math.sin(phi) * Math.sin(theta) * radius * 0.85;

        const v = new THREE.Vector3(x, y, z);
        somata.push(v);
        somaPositions[i * 3] = x;
        somaPositions[i * 3 + 1] = y;
        somaPositions[i * 3 + 2] = z;
      }

      // Connect nearby somata into synaptic axonal arborization
      const edges: AxonEdge[] = [];
      const maxDist = isMobileViewport ? 15.5 : 17.5;
      const maxConnectionsPerNode = isMobileViewport ? 4 : 5;
      const degreeCount = new Array<number>(somaCount).fill(0);

      for (let i = 0; i < somaCount; i++) {
        for (let j = i + 1; j < somaCount; j++) {
          if (degreeCount[i] >= maxConnectionsPerNode || degreeCount[j] >= maxConnectionsPerNode) {
            continue;
          }
          const d = somata[i].distanceTo(somata[j]);
          if (d < maxDist) {
            edges.push({ a: somata[i], b: somata[j] });
            degreeCount[i] += 1;
            degreeCount[j] += 1;
          }
        }
      }

      const axonPositions = new Float32Array(edges.length * 6);
      const axonColors = new Float32Array(edges.length * 6);
      edges.forEach((edge, idx) => {
        axonPositions[idx * 6] = edge.a.x;
        axonPositions[idx * 6 + 1] = edge.a.y;
        axonPositions[idx * 6 + 2] = edge.a.z;
        axonPositions[idx * 6 + 3] = edge.b.x;
        axonPositions[idx * 6 + 4] = edge.b.y;
        axonPositions[idx * 6 + 5] = edge.b.z;
      });

      const somaGeo = new THREE.BufferGeometry();
      somaGeo.setAttribute('position', new THREE.BufferAttribute(somaPositions, 3));
      somaGeo.setAttribute('color', new THREE.BufferAttribute(somaColors, 3));

      const somaMat = new THREE.PointsMaterial({
        size: isMobileViewport ? 2.1 : 2.35,
        map: nodeTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const somaPoints = new THREE.Points(somaGeo, somaMat);
      neuronGroup.add(somaPoints);

      const axonGeo = new THREE.BufferGeometry();
      axonGeo.setAttribute('position', new THREE.BufferAttribute(axonPositions, 3));
      axonGeo.setAttribute('color', new THREE.BufferAttribute(axonColors, 3));

      const axonMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const axonLines = new THREE.LineSegments(axonGeo, axonMat);
      neuronGroup.add(axonLines);

      // Action-potential synaptic pulses traversing axonal pathways
      const pulseCount = Math.min(edges.length, isMobileViewport ? 18 : 30);
      const pulses: SynapticPulse[] = [];
      const pulsePositions = new Float32Array(pulseCount * 3);
      for (let p = 0; p < pulseCount; p++) {
        pulses.push({
          edgeIndex: Math.floor((p / Math.max(pulseCount, 1)) * edges.length),
          t: Math.random(),
          speed: 0.25 + Math.random() * 0.45
        });
      }

      const pulseGeo = new THREE.BufferGeometry();
      pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
      const pulseMat = new THREE.PointsMaterial({
        size: isMobileViewport ? 2.8 : 3.2,
        color: 0x7dd3fc,
        map: nodeTexture,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
      neuronGroup.add(pulsePoints);

      // Peripheral synaptic field dust
      const dustCount = isMobileViewport ? 360 : 950;
      const dustPositions = new Float32Array(dustCount * 3);
      const dustColors = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distFromCenter = 24 + Math.random() * 52;
        const height = (Math.random() - 0.5) * 60;
        dustPositions[i * 3] = Math.cos(angle) * distFromCenter;
        dustPositions[i * 3 + 1] = Math.sin(angle) * distFromCenter * 0.58 + height * 0.35;
        dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 32 - 14;
      }

      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
      dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));
      const dustMat = new THREE.PointsMaterial({
        size: isMobileViewport ? 0.7 : 0.8,
        vertexColors: true,
        map: nodeTexture,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const dustPoints = new THREE.Points(dustGeo, dustMat);
      scene.add(dustPoints);

      const applyPalette = () => {
        const isLight = getIsLight();
        const pal = isLight ? lightPalette : darkPalette;
        const blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;

        fog.color.setHex(isLight ? 0xf8fafc : 0x06080a);

        for (let i = 0; i < somaCount; i++) {
          const col = pal[i % pal.length];
          somaColors[i * 3] = col.r;
          somaColors[i * 3 + 1] = col.g;
          somaColors[i * 3 + 2] = col.b;
        }
        (somaGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;

        for (let e = 0; e < edges.length; e++) {
          const cA = pal[e % pal.length];
          const cB = pal[(e + 1) % pal.length];
          axonColors[e * 6] = cA.r;
          axonColors[e * 6 + 1] = cA.g;
          axonColors[e * 6 + 2] = cA.b;
          axonColors[e * 6 + 3] = cB.r;
          axonColors[e * 6 + 4] = cB.g;
          axonColors[e * 6 + 5] = cB.b;
        }
        (axonGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;

        for (let d = 0; d < dustCount; d++) {
          const col = pal[d % pal.length];
          dustColors[d * 3] = col.r;
          dustColors[d * 3 + 1] = col.g;
          dustColors[d * 3 + 2] = col.b;
        }
        (dustGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;

        somaMat.blending = blending;
        somaMat.opacity = isLight ? 0.72 : 0.92;
        axonMat.blending = blending;
        axonMat.opacity = isLight ? 0.22 : 0.34;
        pulseMat.blending = blending;
        pulseMat.color.setHex(isLight ? 0x0284c7 : 0x7dd3fc);
        pulseMat.opacity = isLight ? 0.85 : 0.95;
        dustMat.blending = blending;
        dustMat.opacity = isLight ? 0.28 : 0.5;

        somaMat.needsUpdate = true;
        axonMat.needsUpdate = true;
        pulseMat.needsUpdate = true;
        dustMat.needsUpdate = true;
      };

      applyPalette();

      let mouseX = 0;
      let mouseY = 0;
      let targetMouseX = 0;
      let targetMouseY = 0;

      const onPointerMove = (e: MouseEvent) => {
        targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
        targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        const { width, height } = getSize();
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 2));
      };
      window.addEventListener('resize', onResize);

      let animationFrameId = 0;
      let isVisible = true;
      let lastTime = performance.now();
      const scratchPos = new THREE.Vector3();

      const updatePulses = (delta: number) => {
        if (edges.length === 0) return;
        for (let p = 0; p < pulses.length; p++) {
          const pulse = pulses[p];
          pulse.t += delta * pulse.speed;
          if (pulse.t >= 1) {
            pulse.t = 0;
            pulse.edgeIndex = (pulse.edgeIndex + 7) % edges.length;
          }
          const edge = edges[pulse.edgeIndex];
          scratchPos.lerpVectors(edge.a, edge.b, pulse.t);
          pulsePositions[p * 3] = scratchPos.x;
          pulsePositions[p * 3 + 1] = scratchPos.y;
          pulsePositions[p * 3 + 2] = scratchPos.z;
        }
        (pulseGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      };

      // Position initial pulses cleanly even for reduced-motion single-frame render
      updatePulses(0);

      const animate = (currentTime: number = performance.now()) => {
        if (!isVisible && !reducedMotion) return;
        if (!reducedMotion) {
          animationFrameId = requestAnimationFrame(animate);
        }

        const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
        lastTime = currentTime;

        mouseX += (targetMouseX - mouseX) * 0.03;
        mouseY += (targetMouseY - mouseY) * 0.03;

        if (!reducedMotion) {
          neuronGroup.rotation.y += delta * 0.048;
          neuronGroup.rotation.x = THREE.MathUtils.lerp(neuronGroup.rotation.x, mouseY * 0.14, 0.05);
          dustPoints.rotation.y -= delta * 0.014;
          updatePulses(delta);
        }

        camera.position.x = mouseX * 2.2;
        camera.position.y = mouseY * 1.6;
        camera.lookAt(0, 0, -4);

        renderer.render(scene, camera);
      };

      const onThemeChange = () => {
        applyPalette();
        if (reducedMotion || !isVisible) {
          renderer.render(scene, camera);
        }
      };
      window.addEventListener('themechange', onThemeChange);

      const observer =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver(
              (entries) => {
                const nextVisible = Boolean(entries[0]?.isIntersecting);
                if (nextVisible === isVisible) return;
                isVisible = nextVisible;
                if (isVisible && !reducedMotion) {
                  lastTime = performance.now();
                  animationFrameId = requestAnimationFrame(animate);
                } else if (!isVisible && animationFrameId) {
                  cancelAnimationFrame(animationFrameId);
                  animationFrameId = 0;
                }
              },
              { threshold: 0.01 }
            )
          : null;

      if (observer) {
        observer.observe(container);
      }

      animate();

      teardown = () => {
        if (observer) observer.disconnect();
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('themechange', onThemeChange);

        somaGeo.dispose();
        somaMat.dispose();
        axonGeo.dispose();
        axonMat.dispose();
        pulseGeo.dispose();
        pulseMat.dispose();
        dustGeo.dispose();
        dustMat.dispose();
        nodeTexture.dispose();
        renderer.dispose();

        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    const idleId = win.requestIdleCallback
      ? win.requestIdleCallback(startScene, { timeout: 220 })
      : null;
    const timerId = idleId === null ? setTimeout(startScene, 120) : null;

    return () => {
      cancelled = true;
      if (idleId !== null && win.cancelIdleCallback) win.cancelIdleCallback(idleId);
      if (timerId !== null) clearTimeout(timerId);
      if (teardown) teardown();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-webgl-container"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    />
  );
}
