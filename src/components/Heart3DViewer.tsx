import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw, Activity } from 'lucide-react';

export interface HeartRegion3D {
  id: string;
  code: string;
  label: string;
  title: string;
  statNote?: string;
  summary: string;
  procedures: string[];
  treatmentSlug: string;
  anchor3D: [number, number, number];
  cameraPos: [number, number, number];
}

const HEART_REGIONS: HeartRegion3D[] = [
  {
    id: 'coronary',
    code: '01',
    label: 'Coronary Arteries',
    title: 'Coronary Arteries (LAD, LCx & RCA)',
    statNote: '500+ Cases',
    summary:
      'Arteries coursing over the heart surface supplying oxygenated blood to the myocardium. Narrowing causes angina or acute heart attack.',
    procedures: [
      'Radial & Femoral Coronary Angiography',
      'Simple, Bifurcation & Left Main Angioplasty (Stenting)',
      'Treadmill Stress Test (TMT) & Dobutamine Stress Echo',
    ],
    treatmentSlug: 'angiography',
    anchor3D: [0.22, -0.08, 0.72],
    cameraPos: [0.55, 0.15, 3.65],
  },
  {
    id: 'valves',
    code: '02',
    label: 'Heart Valves',
    title: 'Mitral, Aortic & Pulmonary Valves',
    statNote: '100+ Cases',
    summary:
      'Precision one-way leaflets separating atria, ventricles, and great vessels. Stenotic valves can often be widened without open-heart surgery.',
    procedures: [
      'Inoue Balloon Mitral, Aortic & Pulmonary Valvuloplasty',
      'Adult, Paediatric, 3D & Transesophageal Echo (TEE)',
      'Long-term Valvular Disease Surveillance',
    ],
    treatmentSlug: 'balloon-valvuloplasty',
    anchor3D: [0.05, 0.34, 0.42],
    cameraPos: [-0.45, 0.7, 3.55],
  },
  {
    id: 'conduction',
    code: '03',
    label: 'Electrical Rhythm',
    title: 'SA / AV Node & Conduction System',
    statNote: '50+ Implants',
    summary:
      'The heart’s intrinsic electrical pacemaker and bundle pathways controlling beat rate and rhythm stability.',
    procedures: [
      'Permanent & Temporary Pacemaker Implantation',
      'ICD & CRT Device Implantation',
      '12-Lead ECG & 24-Hour Holter Monitoring',
    ],
    treatmentSlug: 'pacemaker-implantation',
    anchor3D: [-0.52, 0.38, 0.38],
    cameraPos: [-1.45, 0.5, 3.3],
  },
  {
    id: 'septum',
    code: '04',
    label: 'Septum & Shunts',
    title: 'Atrial & Ventricular Septum / PDA',
    summary:
      'Muscular partition between left and right heart chambers. Congenital septal holes (ASD, VSD, PDA) are treated with non-surgical device closures.',
    procedures: [
      'Transcatheter ASD, VSD & PDA Device Closure',
      'Paediatric & Prenatal Fetal Echocardiography',
      'Diagnostic Cardiac Catheterization',
    ],
    treatmentSlug: 'device-closure',
    anchor3D: [-0.08, -0.24, 0.64],
    cameraPos: [0.0, -0.2, 3.65],
  },
  {
    id: 'aorta',
    code: '05',
    label: 'Aorta & Vessels',
    title: 'Aortic Arch & Peripheral Arteries',
    summary:
      'Primary systemic arterial trunk branching to carotid, upper-limb, and lower-limb arteries.',
    procedures: [
      'Carotid, Upper Limb & Lower Limb Angioplasty',
      'Catheter-Directed Thrombolysis (CDT)',
      'Hypertension & Cholesterol Management',
    ],
    treatmentSlug: 'peripheral-arterial-disease',
    anchor3D: [0.06, 1.05, 0.08],
    cameraPos: [0.25, 1.15, 3.6],
  },
  {
    id: 'myocardium',
    code: '06',
    label: 'Ventricles & Sac',
    title: 'Ventricular Myocardium & Pericardium',
    summary:
      'Main pumping chambers and protective pericardial sac—evaluated for Ejection Fraction, heart failure, and tamponade.',
    procedures: [
      'Heart Failure Guideline Therapy (GDMT)',
      'Echo-Guided Pericardiocentesis for Tamponade',
      'Intra-Aortic Balloon Pump (IABP) Support',
    ],
    treatmentSlug: 'heart-failure',
    anchor3D: [0.25, -0.78, 0.45],
    cameraPos: [0.95, -0.55, 3.55],
  },
];

function createTube(
  points: [number, number, number][],
  radius: number,
  material: THREE.Material,
  tubularSegments = 44,
  radialSegments = 16
) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false);
  return new THREE.Mesh(geo, material);
}

export const Heart3DViewer: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>('coronary');
  const [isBeating, setIsBeating] = useState<boolean>(true);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [webglFailed, setWebglFailed] = useState<boolean>(false);
  const [webglError, setWebglError] = useState<string>('');
  const [retryCount, setRetryCount] = useState<number>(0);
  const [pins2D, setPins2D] = useState<
    Record<string, { x: number; y: number; visible: boolean }>
  >({});

  const activeRegion = HEART_REGIONS.find((r) => r.id === activeId) || HEART_REGIONS[0];

  const isBeatingRef = useRef(isBeating);
  isBeatingRef.current = isBeating;
  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;

  const cameraTargetRef = useRef<THREE.Vector3 | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  const focusRegion = (reg: HeartRegion3D) => {
    setActiveId(reg.id);
    setAutoRotate(false);
    cameraTargetRef.current = new THREE.Vector3(...reg.cameraPos);
  };

  const resetView = () => {
    setAutoRotate(true);
    cameraTargetRef.current = new THREE.Vector3(0.2, 0.2, 3.85);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let cancelled = false;
    setWebglFailed(false);
    setWebglError('');

    let renderer: THREE.WebGLRenderer | null = null;
    let lastError = '';

    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2', { antialias: true, alpha: true, failIfMajorPerformanceCaveat: false }) ||
      probeCanvas.getContext('webgl', { antialias: true, alpha: true, failIfMajorPerformanceCaveat: false }) ||
      probeCanvas.getContext('webgl', { antialias: false, alpha: true, failIfMajorPerformanceCaveat: false }) ||
      (probeCanvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (gl) {
      try {
        renderer = new THREE.WebGLRenderer({
          canvas: probeCanvas,
          context: gl as WebGLRenderingContext,
          antialias: true,
          alpha: true,
        });
      } catch (err) {
        lastError = err instanceof Error ? err.message : String(err);
        renderer = null;
      }
    } else {
      lastError = 'WebGL context returned null (graphics acceleration or browser shield disabled WebGL).';
    }

    if (!renderer) {
      const attempts: THREE.WebGLRendererParameters[] = [
        { antialias: false, alpha: true, failIfMajorPerformanceCaveat: false },
      ];
      for (const opts of attempts) {
        try {
          renderer = new THREE.WebGLRenderer(opts);
          break;
        } catch (err) {
          lastError = err instanceof Error ? err.message : String(err);
          renderer = null;
        }
      }
    }

    if (!renderer) {
      console.warn('[Heart3DViewer] WebGL unavailable:', lastError);
      if (!cancelled) {
        setWebglError(lastError);
        setWebglFailed(true);
      }
      return;
    }

    const activeRenderer = renderer;
    const onContextLost = (ev: Event) => {
      ev.preventDefault();
    };
    activeRenderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 460;

    activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    activeRenderer.setSize(width, height);
    activeRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    activeRenderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(activeRenderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0.2, 0.2, 3.85);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, activeRenderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 5.4;
    controls.target.set(0, 0.05, 0);
    controlsRef.current = controls;

    controls.addEventListener('start', () => {
      cameraTargetRef.current = null;
      setAutoRotate(false);
    });

    // Dramatic Dark Studio Lighting
    scene.add(new THREE.AmbientLight(0xe2e8f0, 0.65));
    const keyLight = new THREE.DirectionalLight(0xfff1f2, 2.2);
    keyLight.position.set(3.5, 4.5, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.5);
    rimLight.position.set(-4.0, 2.2, -3.5);
    scene.add(rimLight);

    const underLight = new THREE.PointLight(0xf43f5e, 1.2, 10);
    underLight.position.set(0.4, -2.5, 2.5);
    scene.add(underLight);

    const myocardiumMat = new THREE.MeshPhysicalMaterial({
      color: 0xc2273a,
      roughness: 0.36,
      metalness: 0.05,
      clearcoat: 0.45,
      clearcoatRoughness: 0.28,
    });
    const atriumMat = new THREE.MeshPhysicalMaterial({
      color: 0x991b2e,
      roughness: 0.42,
      clearcoat: 0.35,
    });
    const aortaMat = new THREE.MeshPhysicalMaterial({
      color: 0xd92b42,
      roughness: 0.34,
      clearcoat: 0.4,
    });
    const veinMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      roughness: 0.38,
      clearcoat: 0.35,
    });
    const pulmonaryMat = new THREE.MeshPhysicalMaterial({
      color: 0x2563eb,
      roughness: 0.4,
      clearcoat: 0.32,
    });
    const coronaryMat = new THREE.MeshPhysicalMaterial({
      color: 0xfb7185,
      emissive: 0x4c0519,
      roughness: 0.25,
      clearcoat: 0.6,
    });
    const conductionMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xa16207,
      roughness: 0.25,
    });

    const heartRoot = new THREE.Group();
    scene.add(heartRoot);
    const muscleGroup = new THREE.Group();
    heartRoot.add(muscleGroup);

    const lvGeo = new THREE.SphereGeometry(0.62, 42, 42);
    const lvPos = lvGeo.attributes.position;
    for (let i = 0; i < lvPos.count; i++) {
      let x = lvPos.getX(i);
      let y = lvPos.getY(i);
      let z = lvPos.getZ(i);
      const taper = y < 0 ? 1 + y * 0.65 : 1 - y * 0.15;
      x *= 0.88 * taper;
      z *= 0.84 * taper;
      y *= 1.32;
      if (y < -0.25) x += (-y - 0.25) * 0.28;
      lvPos.setXYZ(i, x, y, z);
    }
    lvGeo.computeVertexNormals();
    const lvMesh = new THREE.Mesh(lvGeo, myocardiumMat);
    lvMesh.position.set(0.16, -0.34, 0.04);
    lvMesh.rotation.z = 0.24;
    muscleGroup.add(lvMesh);

    const rvGeo = new THREE.SphereGeometry(0.52, 36, 36);
    const rvPos = rvGeo.attributes.position;
    for (let i = 0; i < rvPos.count; i++) {
      let x = rvPos.getX(i);
      let y = rvPos.getY(i);
      let z = rvPos.getZ(i);
      const taper = y < 0 ? 1 + y * 0.55 : 1;
      x *= 0.85 * taper;
      y *= 1.18;
      z *= 0.78 * taper;
      rvPos.setXYZ(i, x, y, z);
    }
    rvGeo.computeVertexNormals();
    const rvMesh = new THREE.Mesh(rvGeo, myocardiumMat);
    rvMesh.position.set(-0.26, -0.24, 0.16);
    rvMesh.rotation.z = -0.15;
    muscleGroup.add(rvMesh);

    const raMesh = new THREE.Mesh(new THREE.SphereGeometry(0.38, 30, 30), atriumMat);
    raMesh.scale.set(0.92, 1.08, 0.9);
    raMesh.position.set(-0.52, 0.28, 0.05);
    muscleGroup.add(raMesh);

    const laMesh = new THREE.Mesh(new THREE.SphereGeometry(0.36, 30, 30), atriumMat);
    laMesh.scale.set(1.05, 0.9, 0.92);
    laMesh.position.set(0.36, 0.36, -0.18);
    muscleGroup.add(laMesh);

    const lad = createTube(
      [
        [0.02, 0.34, 0.44],
        [0.08, 0.1, 0.58],
        [0.16, -0.22, 0.62],
        [0.24, -0.58, 0.5],
        [0.3, -0.88, 0.28],
      ],
      0.032,
      coronaryMat
    );
    const diag = createTube(
      [
        [0.11, 0.02, 0.6],
        [0.32, -0.18, 0.54],
        [0.48, -0.45, 0.36],
      ],
      0.02,
      coronaryMat,
      24
    );
    const lcx = createTube(
      [
        [0.02, 0.34, 0.44],
        [0.34, 0.26, 0.42],
        [0.58, 0.12, 0.14],
        [0.52, 0.06, -0.26],
      ],
      0.024,
      coronaryMat,
      30
    );
    const rca = createTube(
      [
        [-0.08, 0.34, 0.42],
        [-0.36, 0.14, 0.5],
        [-0.56, -0.16, 0.38],
        [-0.48, -0.46, 0.18],
        [-0.22, -0.62, -0.18],
      ],
      0.026,
      coronaryMat,
      32
    );
    muscleGroup.add(lad, diag, lcx, rca);

    const saNode = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 16), conductionMat);
    saNode.position.set(-0.56, 0.48, 0.32);
    const avNode = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 16), conductionMat);
    avNode.position.set(-0.22, 0.14, 0.45);
    const hisBundle = createTube(
      [
        [-0.56, 0.48, 0.32],
        [-0.38, 0.32, 0.42],
        [-0.22, 0.14, 0.45],
        [-0.08, -0.24, 0.5],
      ],
      0.012,
      conductionMat,
      24
    );
    muscleGroup.add(saNode, avNode, hisBundle);

    const svc = createTube(
      [
        [-0.54, 1.24, -0.02],
        [-0.54, 0.78, 0.04],
        [-0.52, 0.42, 0.06],
      ],
      0.135,
      veinMat
    );
    const ivc = createTube(
      [
        [-0.5, 0.04, -0.1],
        [-0.52, -0.58, -0.22],
        [-0.52, -0.96, -0.26],
      ],
      0.13,
      veinMat
    );
    heartRoot.add(svc, ivc);

    const aorta = createTube(
      [
        [-0.02, 0.34, 0.06],
        [-0.05, 0.78, 0.14],
        [0.08, 1.08, 0.02],
        [0.24, 0.98, -0.24],
        [0.2, 0.42, -0.36],
        [0.14, -0.82, -0.36],
      ],
      0.155,
      aortaMat,
      56
    );
    const branch1 = createTube(
      [
        [-0.02, 1.0, 0.08],
        [-0.14, 1.38, 0.08],
      ],
      0.055,
      aortaMat,
      16
    );
    const branch2 = createTube(
      [
        [0.08, 1.07, 0.0],
        [0.08, 1.44, -0.02],
      ],
      0.045,
      aortaMat,
      16
    );
    const branch3 = createTube(
      [
        [0.18, 1.04, -0.1],
        [0.32, 1.38, -0.14],
      ],
      0.045,
      aortaMat,
      16
    );
    heartRoot.add(aorta, branch1, branch2, branch3);

    const pulmTrunk = createTube(
      [
        [-0.18, 0.22, 0.34],
        [-0.06, 0.56, 0.32],
        [0.12, 0.68, 0.14],
        [0.58, 0.64, -0.08],
      ],
      0.125,
      pulmonaryMat,
      36
    );
    const rightPulm = createTube(
      [
        [0.05, 0.64, 0.18],
        [-0.45, 0.64, -0.06],
        [-0.82, 0.62, -0.14],
      ],
      0.095,
      pulmonaryMat,
      24
    );
    heartRoot.add(pulmTrunk, rightPulm);

    const valveRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.16, 0.022, 12, 28),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.4 })
    );
    valveRing.position.set(0.05, 0.34, 0.32);
    valveRing.rotation.x = Math.PI / 2.2;
    heartRoot.add(valveRing);

    const handleResize = () => {
      if (!container || cancelled) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      activeRenderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();

    const animate = () => {
      if (cancelled) return;
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (isBeatingRef.current) {
        const c = (elapsed * 1.2) % 1;
        let contraction = 0;
        if (c < 0.15) {
          contraction = Math.sin((c / 0.15) * Math.PI) * 0.048;
        } else if (c > 0.22 && c < 0.38) {
          contraction = Math.sin(((c - 0.22) / 0.16) * Math.PI) * 0.025;
        }
        const s = 1 - contraction;
        muscleGroup.scale.set(s, 1 - contraction * 0.55, s);
      } else {
        muscleGroup.scale.set(1, 1, 1);
      }

      const curId = activeIdRef.current;
      coronaryMat.emissive.setHex(curId === 'coronary' ? 0x9f1239 : 0x3b0712);
      conductionMat.emissive.setHex(curId === 'conduction' ? 0xeab308 : 0x713f12);
      aortaMat.emissive.setHex(curId === 'aorta' ? 0x881337 : 0x000000);

      if (autoRotateRef.current) {
        heartRoot.rotation.y += 0.004;
      }

      if (cameraTargetRef.current) {
        camera.position.lerp(cameraTargetRef.current, 0.08);
        if (camera.position.distanceTo(cameraTargetRef.current) < 0.02) {
          cameraTargetRef.current = null;
        }
      }

      controls.update();
      activeRenderer.render(scene, camera);

      const cw = container.clientWidth;
      const ch = container.clientHeight;
      const nextPins: Record<string, { x: number; y: number; visible: boolean }> = {};
      for (const reg of HEART_REGIONS) {
        projVec.set(...reg.anchor3D);
        heartRoot.localToWorld(projVec);
        projVec.project(camera);
        nextPins[reg.id] = {
          x: (projVec.x * 0.5 + 0.5) * cw,
          y: (-projVec.y * 0.5 + 0.5) * ch,
          visible: projVec.z < 1,
        };
      }
      if (!cancelled) setPins2D(nextPins);
    };

    animate();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      activeRenderer.domElement.removeEventListener('webglcontextlost', onContextLost, false);
      controls.dispose();
      activeRenderer.dispose();
      if (activeRenderer.domElement.parentElement === container) {
        container.removeChild(activeRenderer.domElement);
      }
    };
  }, [retryCount]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
      {/* ClinicMaster Deep Navy 3D Studio Viewport */}
      <div className="lg:col-span-7 rounded-3xl bg-[#031B4E] border border-[#052870] overflow-hidden shadow-2xl relative flex flex-col justify-between">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(0,176,208,0.22) 0%, rgba(225,29,72,0.12) 45%, rgba(3,27,78,0) 75%)',
          }}
        />

        <div className="px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 relative z-10">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00B0D0]/20 border border-[#00B0D0]/35 text-[11px] font-semibold text-[#7CE8FC]">
              <Activity className="w-3 h-3" /> 3D Cardiac Studio
            </span>
            <span className="text-xs text-white/65 hidden sm:inline">
              Drag to orbit 360° • Click markers
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsBeating((b) => !b)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-[11px] font-medium text-white cursor-pointer transition-colors"
            >
              {isBeating ? (
                <Pause className="w-3 h-3 text-[#00B0D0]" />
              ) : (
                <Play className="w-3 h-3 text-emerald-400" />
              )}
              {isBeating ? '72 BPM' : 'Paused'}
            </button>
            <button
              type="button"
              onClick={resetView}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-[11px] font-medium text-white/85 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
        </div>

        <div className="relative h-[390px] sm:h-[450px] w-full">
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {webglFailed && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 gap-3 bg-[#031B4E]/95">
              <p className="text-sm font-semibold text-white">
                WebGL 3D rendering is paused in this browser.
              </p>
              <p className="text-xs text-white/70 max-w-sm">
                {webglError || 'Enable hardware acceleration or relax browser shields to load the interactive 360° beating heart.'}
              </p>
              <button
                type="button"
                onClick={() => setRetryCount((c) => c + 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00B0D0] hover:bg-[#0097B3] text-white text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retry 3D Heart
              </button>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {HEART_REGIONS.map((reg) => {
              const p = pins2D[reg.id];
              if (!p || !p.visible) return null;
              const isActive = reg.id === activeId;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => focusRegion(reg)}
                  style={{ left: `${p.x}px`, top: `${p.y}px` }}
                  className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#00B0D0] text-white border border-white shadow-lg scale-110 z-20'
                      : 'bg-[#031B4E]/85 text-white border border-white/25 hover:border-[#00B0D0] z-10'
                  }`}
                >
                  <span className="opacity-85">{reg.code}</span>
                  <span className="hidden sm:inline">{reg.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-5 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/65 relative z-10">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" /> Arteries & Muscle
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00B0D0]" /> Venous & Pulmonary
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-yellow-400" /> Conduction
            </span>
          </div>
          <span>Scroll to zoom</span>
        </div>
      </div>

      {/* Clinical Inspector Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
          {HEART_REGIONS.map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => focusRegion(reg)}
              className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-semibold border transition-all cursor-pointer ${
                reg.id === activeId
                  ? 'bg-[#031B4E] text-white border-[#031B4E] shadow-sm'
                  : 'bg-white text-[#031B4E] border-[#E1EBF1] hover:border-[#00B0D0] hover:bg-[#ECF5FB]/50'
              }`}
            >
              <span className={reg.id === activeId ? 'text-[#00B0D0] mr-1.5' : 'text-[#566593] mr-1.5'}>
                {reg.code}
              </span>
              {reg.label}
            </button>
          ))}
        </div>

        <div className="card-modern rounded-3xl p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECF5FB] text-[#0097B3] text-[11px] font-semibold">
                  Region {activeRegion.code}
                </span>
                <h3 className="text-xl font-bold text-[#031B4E] mt-2">{activeRegion.title}</h3>
              </div>
              {activeRegion.statNote && (
                <span className="px-3 py-1 rounded-full bg-[#031B4E] text-white text-xs font-semibold whitespace-nowrap">
                  {activeRegion.statNote}
                </span>
              )}
            </div>

            <p className="text-sm text-[#566593] leading-relaxed">{activeRegion.summary}</p>

            <div className="pt-3 border-t border-[#E1EBF1] space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#566593]">
                Clinical Procedures by Dr. Maske
              </div>
              <ul className="space-y-2">
                {activeRegion.procedures.map((proc) => (
                  <li key={proc} className="flex items-start gap-2.5 text-sm text-[#031B4E]">
                    <CheckCircle2 className="w-4 h-4 text-[#00B0D0] shrink-0 mt-0.5" />
                    <span>{proc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            to={`/treatments/${activeRegion.treatmentSlug}`}
            className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#ECF5FB] hover:bg-[#00B0D0] hover:text-white text-[#031B4E] text-sm font-semibold transition-colors"
          >
            Explore Clinical Protocol <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
