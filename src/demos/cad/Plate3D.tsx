import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { DRAWING, holeSpacing } from './logic';
import type { PlateParams } from './logic';

interface View {
  yaw: number;
  pitch: number;
}

const DEFAULT_VIEW: View = { yaw: -0.55, pitch: 0.75 };
const STEP = 0.12;

function webglAvailable(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function buildPlate(p: PlateParams): THREE.Mesh {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(p.length, 0);
  shape.lineTo(p.length, p.width);
  shape.lineTo(0, p.width);
  shape.closePath();
  for (const hx of [p.hole1X, p.hole2X]) {
    const hole = new THREE.Path();
    hole.absarc(hx, p.holeY, p.holeDiameter / 2, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }
  const geo = new THREE.ExtrudeGeometry(shape, { depth: p.thickness, bevelEnabled: false, curveSegments: 48 });
  geo.translate(-p.length / 2, -p.width / 2, 0);
  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ color: 0x8fa3b5, metalness: 0.25, roughness: 0.55 }),
  );
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo, 30),
    new THREE.LineBasicMaterial({ color: 0x27384a }),
  );
  mesh.add(edges);
  return mesh;
}

function ring(cx: number, cy: number, r: number, color: number, z: number): THREE.Mesh {
  const m = new THREE.Mesh(
    new THREE.RingGeometry(r + 0.6, r + 2.2, 48),
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
  );
  m.position.set(cx - DRAWING.length / 2, cy - DRAWING.width / 2, z);
  return m;
}

function line(points: THREE.Vector3[], color: number): THREE.Line {
  return new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color }),
  );
}

function disposeObject(obj: THREE.Object3D) {
  obj.traverse((o) => {
    const m = o as THREE.Mesh;
    m.geometry?.dispose();
    const mat = m.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
    else mat?.dispose();
  });
}

export function Plate3D({ model }: { model: PlateParams }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>(DEFAULT_VIEW);
  const viewRef = useRef(view);
  viewRef.current = view;
  const redrawRef = useRef<() => void>(() => {});
  const modelRef = useRef(model);
  modelRef.current = model;
  const [supported] = useState(webglAvailable);
  const drag = useRef<{ x: number; y: number; view: View } | null>(null);

  // Scene setup (once)
  useEffect(() => {
    const host = hostRef.current;
    if (!host || !supported) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.display = 'block';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf3f6f9);
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(80, -60, 150);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 0.8);
    fill.position.set(-100, 80, 60);
    scene.add(fill);

    const camera = new THREE.PerspectiveCamera(35, 1, 1, 1000);
    const content = new THREE.Group();
    scene.add(content);

    const draw = () => {
      content.children.slice().forEach((c) => {
        content.remove(c);
        disposeObject(c);
      });
      const p = modelRef.current;
      const plate = buildPlate(p);
      content.add(plate);

      const topZ = p.thickness + 0.3;
      const r = p.holeDiameter / 2;
      const mismatch = p.hole2X !== DRAWING.hole2X;
      // Ghost ring at the drawing's hole 2 position, only when the model differs.
      if (mismatch) content.add(ring(DRAWING.hole2X, DRAWING.holeY, r, 0x1d6fd1, topZ));
      content.add(ring(p.hole2X, p.holeY, r, mismatch ? 0xd93025 : 0x1e8e3e, topZ));
      content.add(ring(p.hole1X, p.holeY, r, 0x1e8e3e, topZ));
      // Spacing dimension line between hole centres.
      const cy = p.holeY - p.width / 2;
      content.add(
        line(
          [
            new THREE.Vector3(p.hole1X - p.length / 2, cy, topZ + 0.3),
            new THREE.Vector3(p.hole2X - p.length / 2, cy, topZ + 0.3),
          ],
          mismatch ? 0xd93025 : 0x1e8e3e,
        ),
      );

      const { yaw, pitch } = viewRef.current;
      const dist = 230;
      camera.position.set(
        dist * Math.cos(pitch) * Math.sin(yaw),
        -dist * Math.cos(pitch) * Math.cos(yaw),
        dist * Math.sin(pitch),
      );
      camera.up.set(0, 0, 1);
      camera.lookAt(0, 0, p.thickness / 2);
      renderer.render(scene, camera);
    };
    redrawRef.current = draw;

    const resize = () => {
      const w = host.clientWidth || 400;
      const h = Math.round(w * 0.68);
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = `${h}px`;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    return () => {
      ro.disconnect();
      content.children.slice().forEach(disposeObject);
      renderer.dispose();
      renderer.domElement.remove();
      redrawRef.current = () => {};
    };
  }, [supported]);

  useEffect(() => {
    redrawRef.current();
  }, [model, view]);

  const rotate = (dYaw: number, dPitch: number) =>
    setView((v) => ({
      yaw: v.yaw + dYaw,
      pitch: Math.max(0.1, Math.min(1.5, v.pitch + dPitch)),
    }));

  const spacing = holeSpacing(model);
  const label = `3D preview of the plate. Hole spacing in this model is ${spacing} millimetres.`;

  if (!supported) {
    return (
      <div className="plate3d-fallback" role="img" aria-label={label}>
        <p>
          3D preview needs WebGL, which is unavailable in this browser. The model values are listed in the
          dimension table instead.
        </p>
      </div>
    );
  }

  return (
    <div className="plate3d">
      <div
        ref={hostRef}
        className="plate3d-host"
        tabIndex={0}
        role="group"
        aria-label={`${label} Use arrow keys to rotate, R to reset.`}
        data-testid="plate3d"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') rotate(-STEP, 0);
          else if (e.key === 'ArrowRight') rotate(STEP, 0);
          else if (e.key === 'ArrowUp') rotate(0, STEP);
          else if (e.key === 'ArrowDown') rotate(0, -STEP);
          else if (e.key === 'r' || e.key === 'R') setView(DEFAULT_VIEW);
          else return;
          e.preventDefault();
        }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, y: e.clientY, view: viewRef.current };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          setView({
            yaw: d.view.yaw + (e.clientX - d.x) * 0.01,
            pitch: Math.max(0.1, Math.min(1.5, d.view.pitch + (e.clientY - d.y) * 0.01)),
          });
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      />
      <div className="plate3d-controls">
        <button type="button" className="btn btn-small" onClick={() => rotate(-STEP * 2, 0)}>
          Rotate left
        </button>
        <button type="button" className="btn btn-small" onClick={() => rotate(STEP * 2, 0)}>
          Rotate right
        </button>
        <button type="button" className="btn btn-small" onClick={() => setView(DEFAULT_VIEW)}>
          Reset view
        </button>
      </div>
      <ul className="legend" aria-label="3D preview legend">
        <li>
          <span className="swatch swatch-ok" aria-hidden="true" /> Matches drawing
        </li>
        <li>
          <span className="swatch swatch-bad" aria-hidden="true" /> Differs from drawing
        </li>
        <li>
          <span className="swatch swatch-ref" aria-hidden="true" /> Drawing position
        </li>
      </ul>
    </div>
  );
}
