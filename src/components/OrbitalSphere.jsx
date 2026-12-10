import { useEffect, useRef, useState } from "react";
import { FaJava } from "react-icons/fa6";
import { SiPython, SiReact, SiSpringboot } from "react-icons/si";

const ORBIT_NODES = [
  { label: "Java", icon: FaJava, color: "#F89820", orbitRadius: 2.35, speed: 0.42, phase: 0.2, tiltX: 0.42, tiltZ: 0.25 },
  { label: "Python", icon: SiPython, color: "#4B8BBE", orbitRadius: 2.55, speed: 0.34, phase: 1.8, tiltX: -0.5, tiltZ: 0.38 },
  { label: "React", icon: SiReact, color: "#61DAFB", orbitRadius: 2.25, speed: 0.48, phase: 3.1, tiltX: 0.22, tiltZ: -0.45 },
  { label: "Spring Boot", icon: SiSpringboot, color: "#6DB33F", orbitRadius: 2.65, speed: 0.3, phase: 4.4, tiltX: -0.35, tiltZ: -0.28 },
  { label: "AI / RAG", icon: null, color: "#C4B5FD", orbitRadius: 2.15, speed: 0.38, phase: 5.4, tiltX: 0.62, tiltZ: -0.15 },
];

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function OrbitalSphere() {
  const containerRef = useRef(null);
  const badgeRefs = useRef([]);
  const [webglReady] = useState(supportsWebGL);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglReady) return undefined;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (cancelled || !containerRef.current) return;

      let renderer;
      let frameId;
      let resizeObserver;
      const disposables = [];
      const track = (obj) => {
        disposables.push(obj);
        return obj;
      };

      try {
        const width = container.clientWidth || 420;
        const height = container.clientHeight || 420;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, 0, 7.6);

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xc4b5fd, 0.9);
        scene.add(ambientLight);

        const purpleLight = new THREE.PointLight(0x8b5cf6, 4.5, 18);
        purpleLight.position.set(3.2, 2.8, 4.2);
        scene.add(purpleLight);

        const cyanLight = new THREE.PointLight(0x38bdf8, 3.0, 16);
        cyanLight.position.set(-3.5, -2.5, 3.0);
        scene.add(cyanLight);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        // Central glowing core sphere
        const coreGeo = track(new THREE.SphereGeometry(0.92, 48, 48));
        const coreMat = track(
          new THREE.MeshStandardMaterial({
            color: 0x3b0764,
            emissive: 0x7c3aed,
            emissiveIntensity: 0.95,
            roughness: 0.25,
            metalness: 0.45,
          })
        );
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        rootGroup.add(coreMesh);

        // Outer geodesic wireframe shell
        const shellGeo = track(new THREE.IcosahedronGeometry(1.18, 2));
        const shellMat = track(
          new THREE.MeshBasicMaterial({
            color: 0xc4b5fd,
            wireframe: true,
            transparent: true,
            opacity: 0.24,
          })
        );
        const shellMesh = new THREE.Mesh(shellGeo, shellMat);
        rootGroup.add(shellMesh);

        // Subtle outer halo sphere
        const haloGeo = track(new THREE.SphereGeometry(1.36, 32, 32));
        const haloMat = track(
          new THREE.MeshBasicMaterial({
            color: 0x8b5cf6,
            transparent: true,
            opacity: 0.08,
            side: THREE.BackSide,
          })
        );
        const haloMesh = new THREE.Mesh(haloGeo, haloMat);
        rootGroup.add(haloMesh);

        // Tilted orbital rings + orbiting accent spheres
        const ringConfigs = [
          { radius: 1.85, tube: 0.012, color: 0xa855f7, opacity: 0.48, rx: 1.15, ry: 0.35, speed: 0.28 },
          { radius: 2.25, tube: 0.01, color: 0x38bdf8, opacity: 0.34, rx: -0.95, ry: 0.65, speed: -0.22 },
          { radius: 2.58, tube: 0.009, color: 0xc4b5fd, opacity: 0.26, rx: 0.55, ry: -0.95, speed: 0.18 },
        ];

        const ringGroups = ringConfigs.map((cfg, idx) => {
          const group = new THREE.Group();
          group.rotation.x = cfg.rx;
          group.rotation.y = cfg.ry;

          const torusGeo = track(new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120));
          const torusMat = track(
            new THREE.MeshBasicMaterial({
              color: cfg.color,
              transparent: true,
              opacity: cfg.opacity,
            })
          );
          group.add(new THREE.Mesh(torusGeo, torusMat));

          const nodeGeo = track(new THREE.SphereGeometry(0.075, 16, 16));
          const nodeMat = track(
            new THREE.MeshBasicMaterial({
              color: idx === 1 ? 0x38bdf8 : 0xc4b5fd,
            })
          );
          const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
          nodeMesh.position.set(cfg.radius, 0, 0);
          group.add(nodeMesh);

          rootGroup.add(group);
          return { group, speed: cfg.speed };
        });

        // Floating 3D particles
        const particleCount = 140;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const cPurple = new THREE.Color(0xa855f7);
        const cLavender = new THREE.Color(0xc4b5fd);
        const cCyan = new THREE.Color(0x38bdf8);

        for (let i = 0; i < particleCount; i++) {
          const radius = 1.6 + Math.random() * 2.1;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);

          positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
          positions[i * 3 + 2] = radius * Math.cos(phi);

          const pick = i % 5 === 0 ? cCyan : i % 2 === 0 ? cLavender : cPurple;
          colors[i * 3] = pick.r;
          colors[i * 3 + 1] = pick.g;
          colors[i * 3 + 2] = pick.b;
        }

        const particlesGeo = track(new THREE.BufferGeometry());
        particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

        const particlesMat = track(
          new THREE.PointsMaterial({
            size: 0.045,
            vertexColors: true,
            transparent: true,
            opacity: 0.85,
            depthWrite: false,
          })
        );
        const particles = new THREE.Points(particlesGeo, particlesMat);
        rootGroup.add(particles);

        // Pointer parallax tracking
        const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
        const handlePointerMove = (e) => {
          const rect = container.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1) * 0.35;
          pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1) * 0.35;
        };
        const handlePointerLeave = () => {
          pointer.targetX = 0;
          pointer.targetY = 0;
        };

        container.addEventListener("pointermove", handlePointerMove);
        container.addEventListener("pointerleave", handlePointerLeave);

        resizeObserver = new ResizeObserver((entries) => {
          const entry = entries[0];
          if (!entry || !renderer) return;
          const w = Math.max(entry.contentRect.width, 200);
          const h = Math.max(entry.contentRect.height, 200);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        });
        resizeObserver.observe(container);

        const vec = new THREE.Vector3();
        const euler = new THREE.Euler();
        const clock = new THREE.Clock();

        const updateScene = (elapsed) => {
          pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06;
          pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06;

          rootGroup.rotation.y = elapsed * 0.14 + pointer.currentX;
          rootGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.08 - pointer.currentY;

          shellMesh.rotation.y = -elapsed * 0.22;
          shellMesh.rotation.x = elapsed * 0.12;
          particles.rotation.y = elapsed * 0.06;

          ringGroups.forEach((ring) => {
            ring.group.rotation.z = elapsed * ring.speed;
          });

          const cw = container.clientWidth || 420;
          const ch = container.clientHeight || 420;

          ORBIT_NODES.forEach((node, idx) => {
            const el = badgeRefs.current[idx];
            if (!el) return;
            const angle = elapsed * node.speed + node.phase;
            vec.set(
              Math.cos(angle) * node.orbitRadius,
              Math.sin(angle) * node.orbitRadius * 0.48,
              Math.sin(angle) * node.orbitRadius * 0.88
            );
            euler.set(node.tiltX, 0, node.tiltZ);
            vec.applyEuler(euler);
            vec.applyEuler(rootGroup.rotation);

            const depthFactor = THREE.MathUtils.clamp((vec.z + 3.2) / 6.4, 0.25, 1.05);
            vec.project(camera);

            const x = (vec.x * 0.5 + 0.5) * cw;
            const y = (-vec.y * 0.5 + 0.5) * ch;

            const scale = 0.8 + depthFactor * 0.26;
            const opacity = 0.45 + depthFactor * 0.55;
            const zIndex = Math.round(depthFactor * 30);

            el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
            el.style.opacity = opacity.toFixed(2);
            el.style.zIndex = String(zIndex);
          });

          renderer.render(scene, camera);
        };

        if (prefersReducedMotion) {
          updateScene(0.8);
        } else {
          const animate = () => {
            const elapsed = clock.getElapsedTime();
            updateScene(elapsed);
            frameId = window.requestAnimationFrame(animate);
          };
          animate();
        }

        cleanup = () => {
          if (frameId) window.cancelAnimationFrame(frameId);
          if (resizeObserver) resizeObserver.disconnect();
          container.removeEventListener("pointermove", handlePointerMove);
          container.removeEventListener("pointerleave", handlePointerLeave);
          disposables.forEach((item) => item.dispose?.());
          if (renderer) {
            renderer.dispose();
            if (renderer.domElement && renderer.domElement.parentNode === container) {
              container.removeChild(renderer.domElement);
            }
          }
        };
      } catch {
        // Fallback radial sphere glow behind badges stays visible
      }
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [webglReady]);

  if (!webglReady) {
    return (
      <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] md:w-[420px] md:h-[420px] flex items-center justify-center">
        <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-brand-purple/30 to-brand-cyan/20 blur-3xl" />
        <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-brand-purple to-indigo-900 shadow-[0_0_60px_rgba(139,92,246,0.6)] border border-brand-lavender/30 flex items-center justify-center">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-lavender">
            Technophile
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D orbital technology visual"
      className="relative w-[300px] h-[300px] sm:w-[370px] sm:h-[370px] md:w-[440px] md:h-[440px] select-none touch-none"
    >
      <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-brand-purple/25 via-brand-violet/15 to-brand-cyan/15 blur-3xl pointer-events-none" />

      {ORBIT_NODES.map((node, index) => (
        <div
          key={node.label}
          ref={(el) => {
            badgeRefs.current[index] = el;
          }}
          className="absolute top-0 left-0 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0C0C16]/85 backdrop-blur-md border border-white/15 shadow-[0_0_20px_rgba(139,92,246,0.28)] whitespace-nowrap will-change-transform"
        >
          {node.icon ? (
            <node.icon style={{ color: node.color }} size={15} />
          ) : (
            <span className="w-2 h-2 rounded-full bg-brand-cyan shadow-[0_0_8px_#22D3EE]" />
          )}
          <span className="text-[11px] font-semibold tracking-wide text-gray-100">
            {node.label}
          </span>
        </div>
      ))}
    </div>
  );
}
