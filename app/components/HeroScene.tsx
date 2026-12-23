'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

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
      const fog = new THREE.FogExp2(getIsLight() ? 0xf8fafc : 0x06080a, 0.0048);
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
      renderer.toneMappingExposure = 1.08;

      container.appendChild(renderer.domElement);

      const makeSnowTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 15);
          grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
          grad.addColorStop(0.32, 'rgba(255, 255, 255, 0.68)');
          grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.14)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(16, 16, 15, 0, Math.PI * 2);
          ctx.fill();
        }
        return new THREE.CanvasTexture(canvas);
      };

      const snowTexture = makeSnowTexture();

      const flakeCount = isMobileViewport ? 900 : 2400;
      const positions = new Float32Array(flakeCount * 3);
      const colors = new Float32Array(flakeCount * 3);
      const fallSpeeds = new Float32Array(flakeCount);
      const driftPhases = new Float32Array(flakeCount);
      const driftAmps = new Float32Array(flakeCount);

      const halfW = 76;
      const halfH = 44;

      for (let i = 0; i < flakeCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * halfW * 2;
        positions[i * 3 + 1] = (Math.random() - 0.5) * halfH * 2;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 44 - 10;

        fallSpeeds[i] = 1.15 + Math.random() * 2.15;
        driftPhases[i] = Math.random() * Math.PI * 2;
        driftAmps[i] = 0.25 + Math.random() * 0.55;
      }

      const snowGeo = new THREE.BufferGeometry();
      snowGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      snowGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const snowMat = new THREE.PointsMaterial({
        size: isMobileViewport ? 0.78 : 0.9,
        vertexColors: true,
        map: snowTexture,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      const snowPoints = new THREE.Points(snowGeo, snowMat);
      scene.add(snowPoints);

      const darkPalette = [
        new THREE.Color(0xffffff),
        new THREE.Color(0xe0f2fe),
        new THREE.Color(0x7dd3fc),
        new THREE.Color(0xc084fc),
        new THREE.Color(0x94a3b8)
      ];
      const lightPalette = [
        new THREE.Color(0x0369a1),
        new THREE.Color(0x0284c7),
        new THREE.Color(0x6d28d9),
        new THREE.Color(0x475569),
        new THREE.Color(0x64748b)
      ];

      const applyPalette = () => {
        const isLight = getIsLight();
        const pal = isLight ? lightPalette : darkPalette;

        fog.color.setHex(isLight ? 0xf8fafc : 0x06080a);

        for (let i = 0; i < flakeCount; i++) {
          const col = pal[i % pal.length];
          colors[i * 3] = col.r;
          colors[i * 3 + 1] = col.g;
          colors[i * 3 + 2] = col.b;
        }
        (snowGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;

        snowMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
        snowMat.opacity = isLight ? 0.42 : 0.72;
        snowMat.needsUpdate = true;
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
          const t = currentTime * 0.0007;
          const posAttr = snowGeo.attributes.position as THREE.BufferAttribute;

          for (let i = 0; i < flakeCount; i++) {
            const idx = i * 3;
            let x = positions[idx] + Math.sin(t + driftPhases[i]) * driftAmps[i] * delta;
            let y = positions[idx + 1] - fallSpeeds[i] * delta;

            if (y < -halfH) {
              y = halfH;
              x = (Math.random() - 0.5) * halfW * 2;
            } else if (x > halfW) {
              x = -halfW;
            } else if (x < -halfW) {
              x = halfW;
            }

            positions[idx] = x;
            positions[idx + 1] = y;
          }

          posAttr.needsUpdate = true;
          snowPoints.rotation.y = Math.sin(currentTime * 0.00012) * 0.04;
        }

        camera.position.x = mouseX * 2.2;
        camera.position.y = mouseY * 1.5;
        camera.lookAt(0, 0, 0);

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

        snowGeo.dispose();
        snowMat.dispose();
        snowTexture.dispose();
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
