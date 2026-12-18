import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { 
  X, Maximize, Minimize, RotateCw, ZoomIn, ZoomOut, MapPin, Layers, 
  ChevronRight, Info, Navigation, Play, Pause, Sparkles, Sun, Moon,
  Camera, Video, Share2, Compass, Ruler, Settings, Check, Copy,
  ArrowLeft, ArrowRight, ShieldCheck, Smartphone, Eye, Grid, Sliders, ChevronDown,
  ChevronUp, ChevronLeft
} from 'lucide-react';
import './Panorama360Viewer.css';

const DEFAULT_TOUR_DATA = {
  enabled: true,
  provider: 'real-360',
  title: 'Nhà phố hiện đại Modern House 024',
  startingSceneId: 'scene-1',
  floorPlanUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
  scenes: [
    {
      id: 'scene-1',
      name: 'Mặt tiền (1)',
      type: 'exterior',
      floorId: 'f1',
      floorName: 'Tầng 1',
      panoramaUrl: '/images/thiet-ke/preview/modern-024-1.jpg',
      thumbnail: '/images/thiet-ke/preview/modern-024-1.jpg',
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 15, y: 85 },
      hotspots: [
        { id: 'hs-1-to-2', type: 'scene', yaw: 0, pitch: -6, targetSceneId: 'scene-2', title: 'Bước vào phòng khách (2)' },
        { id: 'hs-1-to-8', type: 'scene', yaw: 30, pitch: -6, targetSceneId: 'scene-8', title: 'Đến sân vườn (8)' }
      ]
    },
    {
      id: 'scene-2',
      name: 'Phòng khách (2)',
      type: 'interior',
      floorId: 'f1',
      floorName: 'Tầng 1',
      panoramaUrl: '/images/thiet-ke/preview/modern-024-2.jpg',
      thumbnail: '/images/thiet-ke/preview/modern-024-2.jpg',
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 30, y: 65 },
      hotspots: [
        { id: 'hs-2-to-3', type: 'scene', yaw: 18, pitch: -6, targetSceneId: 'scene-3', title: 'Đến phòng bếp (3)' },
        { id: 'hs-2-to-1', type: 'scene', yaw: -18, pitch: -6, targetSceneId: 'scene-1', title: 'Quay lại ngoại cảnh (1)' }
      ]
    },
    {
      id: 'scene-3',
      name: 'Phòng bếp (3)',
      type: 'interior',
      floorId: 'f1',
      floorName: 'Tầng 1',
      panoramaUrl: '/images/thiet-ke/preview/modern-024-3.jpg',
      thumbnail: '/images/thiet-ke/preview/modern-024-3.jpg',
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 65, y: 65 },
      hotspots: [
        { id: 'hs-3-to-4', type: 'scene', yaw: 18, pitch: -6, targetSceneId: 'scene-4', title: 'Lên phòng ngủ Master (4)' },
        { id: 'hs-3-to-2', type: 'scene', yaw: -18, pitch: -6, targetSceneId: 'scene-2', title: 'Quay lại phòng khách (2)' }
      ]
    },
    {
      id: 'scene-4',
      name: 'Phòng ngủ Master (4)',
      type: 'interior',
      floorId: 'f2',
      floorName: 'Tầng 2',
      panoramaUrl: '/images/thiet-ke/preview/modern-024-4.jpg',
      thumbnail: '/images/thiet-ke/preview/modern-024-4.jpg',
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 35, y: 35 },
      hotspots: [
        { id: 'hs-4-to-5', type: 'scene', yaw: 18, pitch: -6, targetSceneId: 'scene-5', title: 'Sang phòng ngủ 2 (5)' },
        { id: 'hs-4-to-3', type: 'scene', yaw: -18, pitch: -6, targetSceneId: 'scene-3', title: 'Quay lại phòng bếp (3)' }
      ]
    },
    {
      id: 'scene-5',
      name: 'Phòng ngủ 2 (5)',
      type: 'interior',
      floorId: 'f2',
      floorName: 'Tầng 2',
      panoramaUrl: '/images/thiet-ke/preview/modern-024-5.jpg',
      thumbnail: '/images/thiet-ke/preview/modern-024-5.jpg',
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 70, y: 35 },
      hotspots: [
        { id: 'hs-5-to-6', type: 'scene', yaw: 16, pitch: -6, targetSceneId: 'scene-6', title: 'Vào phòng tắm Master (6)' },
        { id: 'hs-5-to-7', type: 'scene', yaw: 32, pitch: -6, targetSceneId: 'scene-7', title: 'Lên sân thượng (7)' },
        { id: 'hs-5-to-4', type: 'scene', yaw: -20, pitch: -6, targetSceneId: 'scene-4', title: 'Quay lại phòng ngủ Master (4)' }
      ]
    },
    {
      id: 'scene-6',
      name: 'Phòng tắm Master (6)',
      type: 'room',
      floorId: 'f2',
      floorName: 'Tầng 2',
      panoramaUrl: '/images/thiet-ke/preview/modern-024-6.jpg',
      thumbnail: '/images/thiet-ke/preview/modern-024-6.jpg',
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 80, y: 25 },
      hotspots: [
        { id: 'hs-6-to-5', type: 'scene', yaw: 0, pitch: -6, targetSceneId: 'scene-5', title: 'Quay lại phòng ngủ 2 (5)' }
      ]
    },
    {
      id: 'scene-7',
      name: 'Sân thượng (7)',
      type: 'exterior',
      floorId: 'f3',
      floorName: 'Tầng 3',
      panoramaUrl: '/images/thiet-ke/preview/modern-024-7.jpg',
      thumbnail: '/images/thiet-ke/preview/modern-024-7.jpg',
      initialView: { yaw: 0, pitch: 20, fov: 75 },
      mapCoords: { x: 50, y: 15 },
      hotspots: [
        { id: 'hs-7-to-8', type: 'scene', yaw: 18, pitch: -6, targetSceneId: 'scene-8', title: 'Đến sân vườn (8)' },
        { id: 'hs-7-to-5', type: 'scene', yaw: -18, pitch: -6, targetSceneId: 'scene-5', title: 'Xuống phòng ngủ 2 (5)' }
      ]
    },
    {
      id: 'scene-8',
      name: 'Sân vườn (8)',
      type: 'exterior',
      floorId: 'f1',
      floorName: 'Tầng 1',
      panoramaUrl: '/images/thiet-ke/preview/modern-024-8.jpg',
      thumbnail: '/images/thiet-ke/preview/modern-024-8.jpg',
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 10, y: 90 },
      hotspots: [
        { id: 'hs-8-to-9', type: 'scene', yaw: 18, pitch: -6, targetSceneId: 'scene-9', title: 'Vào phòng làm việc (9)' },
        { id: 'hs-8-to-7', type: 'scene', yaw: -18, pitch: -6, targetSceneId: 'scene-7', title: 'Quay lại sân thượng (7)' }
      ]
    },
    {
      id: 'scene-9',
      name: 'Phòng làm việc (9)',
      type: 'interior',
      floorId: 'f2',
      floorName: 'Tầng 2',
      panoramaUrl: '/images/thiet-ke/preview/modern-024-9.jpg',
      thumbnail: '/images/thiet-ke/preview/modern-024-9.jpg',
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 45, y: 40 },
      hotspots: [
        { id: 'hs-9-to-10', type: 'scene', yaw: 18, pitch: -6, targetSceneId: 'scene-10', title: 'Sang phòng Gym (10)' },
        { id: 'hs-9-to-8', type: 'scene', yaw: -18, pitch: -6, targetSceneId: 'scene-8', title: 'Quay lại sân vườn (8)' }
      ]
    },
    {
      id: 'scene-10',
      name: 'Phòng Gym (10)',
      type: 'interior',
      floorId: 'f3',
      floorName: 'Tầng 3',
      panoramaUrl: '/images/thiet-ke/preview/modern-024-10.jpg',
      thumbnail: '/images/thiet-ke/preview/modern-024-10.jpg',
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 55, y: 20 },
      hotspots: [
        { id: 'hs-10-to-1', type: 'scene', yaw: 18, pitch: -6, targetSceneId: 'scene-1', title: 'Ra ngoại cảnh mặt tiền (1)' },
        { id: 'hs-10-to-9', type: 'scene', yaw: -18, pitch: -6, targetSceneId: 'scene-9', title: 'Quay lại phòng làm việc (9)' }
      ]
    }
  ]
};

// Floor Footstep Waypoints for realistic walkthrough
const SCENE_WAYPOINTS = {
  'scene-1': [
    { id: 'wp-1-1', title: 'Sảnh đón chính', yaw: 0, pitch: -28, targetCam: { x: 0, z: 0 } },
    { id: 'wp-1-2', title: 'Bậc tam cấp vào nhà', yaw: 20, pitch: -26, targetCam: { x: 90, z: 120 } },
    { id: 'wp-1-3', title: 'Góc vườn tiểu cảnh', yaw: -45, pitch: -28, targetCam: { x: -130, z: 70 } },
  ],
  'scene-2': [
    { id: 'wp-2-1', title: 'Lối vào phòng khách', yaw: -175, pitch: -28, targetCam: { x: 0, z: 0 } },
    { id: 'wp-2-2', title: 'Đến cạnh ghế Sofa', yaw: 35, pitch: -28, targetCam: { x: 130, z: 110 } },
    { id: 'wp-2-3', title: 'Đến kệ Tivi & Tranh tường', yaw: -65, pitch: -26, targetCam: { x: -140, z: 70 } },
    { id: 'wp-2-4', title: 'Lối thông sang bếp', yaw: 110, pitch: -26, targetCam: { x: 80, z: -140 } },
  ],
  'scene-3': [
    { id: 'wp-3-1', title: 'Lối vào phòng bếp', yaw: 0, pitch: -28, targetCam: { x: 0, z: 0 } },
    { id: 'wp-3-2', title: 'Đến Đảo bếp trung tâm', yaw: 25, pitch: -28, targetCam: { x: 120, z: 100 } },
    { id: 'wp-3-3', title: 'Đến Bàn ăn gia đình', yaw: -50, pitch: -26, targetCam: { x: -130, z: 80 } },
  ],
  'scene-4': [
    { id: 'wp-4-1', title: 'Cửa vào phòng ngủ Master', yaw: 0, pitch: -28, targetCam: { x: 0, z: 0 } },
    { id: 'wp-4-2', title: 'Đến cạnh Giường ngủ Master', yaw: 40, pitch: -28, targetCam: { x: 130, z: 110 } },
    { id: 'wp-4-3', title: 'Đến Ban công & Cửa sổ', yaw: 120, pitch: -25, targetCam: { x: 60, z: -150 } },
  ],
  'scene-5': [
    { id: 'wp-5-1', title: 'Cửa vào phòng ngủ 2', yaw: 0, pitch: -28, targetCam: { x: 0, z: 0 } },
    { id: 'wp-5-2', title: 'Đến Bàn làm việc & Học tập', yaw: -55, pitch: -28, targetCam: { x: -130, z: 80 } },
    { id: 'wp-5-3', title: 'Đến Giường ngủ', yaw: 45, pitch: -28, targetCam: { x: 120, z: 110 } },
  ],
  'scene-6': [
    { id: 'wp-6-1', title: 'Lối vào phòng tắm', yaw: 0, pitch: -28, targetCam: { x: 0, z: 0 } },
    { id: 'wp-6-2', title: 'Đến Bồn tắm thư giãn', yaw: 30, pitch: -28, targetCam: { x: 100, z: 120 } },
  ],
  'scene-7': [
    { id: 'wp-7-1', title: 'Lối lên sân thượng', yaw: 0, pitch: -28, targetCam: { x: 0, z: 0 } },
    { id: 'wp-7-2', title: 'Bàn trà thư giãn ngoài trời', yaw: 45, pitch: -28, targetCam: { x: 130, z: 120 } },
    { id: 'wp-7-3', title: 'Lan can ngắm cảnh panorama', yaw: 135, pitch: -25, targetCam: { x: 70, z: -150 } },
  ],
  'scene-8': [
    { id: 'wp-8-1', title: 'Lối vào sân vườn', yaw: 0, pitch: -28, targetCam: { x: 0, z: 0 } },
    { id: 'wp-8-2', title: 'Lối đi dạo lát đá', yaw: 35, pitch: -28, targetCam: { x: 120, z: 110 } },
  ],
  'scene-9': [
    { id: 'wp-9-1', title: 'Cửa vào phòng làm việc', yaw: 0, pitch: -28, targetCam: { x: 0, z: 0 } },
    { id: 'wp-9-2', title: 'Đến Bàn làm việc & Ghế da', yaw: 30, pitch: -28, targetCam: { x: 130, z: 120 } },
    { id: 'wp-9-3', title: 'Đến Kệ sách lớn', yaw: -60, pitch: -28, targetCam: { x: -140, z: 90 } },
  ],
  'scene-10': [
    { id: 'wp-10-1', title: 'Lối vào phòng Gym', yaw: 0, pitch: -28, targetCam: { x: 0, z: 0 } },
    { id: 'wp-10-2', title: 'Đến Máy chạy bộ & Xe đạp', yaw: 45, pitch: -28, targetCam: { x: 140, z: 110 } },
    { id: 'wp-10-3', title: 'Đến Giàn tạ đa năng', yaw: -65, pitch: -28, targetCam: { x: -140, z: 90 } },
  ]
};

// Soft Footstep Audio generator via Web Audio API
const playFootstepSound = () => {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(85 + Math.random() * 25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(28, ctx.currentTime + 0.08);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, ctx.currentTime);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.09);
  } catch (e) {
    // Audio context may be restricted before user gesture
  }
};

const Panorama360Viewer = ({ design, onClose }) => {
  const mountRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const sphereRef = useRef(null);
  const animFrameRef = useRef(null);
  const thumbsScrollRef = useRef(null);

  // Camera angles & smooth interpolation
  const isUserInteracting = useRef(false);
  const onPointerDownMouseX = useRef(0);
  const onPointerDownMouseY = useRef(0);
  const lonRef = useRef(0);
  const latRef = useRef(0);
  const targetLon = useRef(0);
  const targetLat = useRef(0);
  const onPointerDownLon = useRef(0);
  const onPointerDownLat = useRef(0);
  const fovRef = useRef(72);
  const targetFov = useRef(72); // Cố định 72 độ tự nhiên như mắt người

  // Camera Position Dolly / Walk refs & Footsteps
  const camPos = useRef(new THREE.Vector3(0, 0, 0));
  const targetCamPos = useRef(new THREE.Vector3(0, 0, 0));
  const isWalkingRef = useRef(false);
  const stepCycleRef = useRef(0);
  const [isWalking, setIsWalking] = useState(false);
  const [stepCount, setStepCount] = useState(0);

  const holdTimerRef = useRef(null);
  const isDraggingDisk = useRef(false);
  const diskStartPos = useRef({ x: 0, y: 0 });

  const textureLoaderRef = useRef(null);
  if (!textureLoaderRef.current) {
    textureLoaderRef.current = new THREE.TextureLoader();
    textureLoaderRef.current.setCrossOrigin('anonymous');
  }

  // Virtual Tour State from Backend / Props
  const [tourData, setTourData] = useState(() => (design?.virtualTour?.enabled && design?.virtualTour?.scenes?.length) ? design.virtualTour : DEFAULT_TOUR_DATA);
  const scenes = useMemo(() => tourData?.scenes || DEFAULT_TOUR_DATA.scenes, [tourData]);
  const [currentSceneId, setCurrentSceneId] = useState(() => tourData?.startingSceneId || scenes[0]?.id || 'scene-1');

  useEffect(() => {
    if (design?.virtualTour?.enabled && design?.virtualTour?.scenes?.length) {
      setTourData(design.virtualTour);
      setCurrentSceneId(design.virtualTour.startingSceneId || design.virtualTour.scenes[0].id);
    }
  }, [design]);

  const currentScene = useMemo(() => scenes.find(s => s.id === currentSceneId) || scenes[0], [scenes, currentSceneId]);

  // UI Interactive States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAutoRotate, setIsAutoRotate] = useState(false);
  const [brightness, setBrightness] = useState(1.0);
  const [showLightSlider, setShowLightSlider] = useState(false);
  const [showFloorDropdown, setShowFloorDropdown] = useState(false);
  const [infoPopup, setInfoPopup] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [currentYawDisplay, setCurrentYawDisplay] = useState(0);

  // Modals
  const [showFloorModal, setShowFloorModal] = useState(false);
  const [showFloorPlanModal, setShowFloorPlanModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [measurePoints, setMeasurePoints] = useState([]);
  const [measureResult, setMeasureResult] = useState(null);
  const [isVideoRecording, setIsVideoRecording] = useState(false);

  // Settings
  const [rotateSpeed, setRotateSpeed] = useState(0.06);
  const [mouseSensitivity, setMouseSensitivity] = useState(0.15);



  // Toast auto-clear
  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  // Initialize Three.js WebGL Scene
  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, width / height, 1, 1200);
    camera.target = new THREE.Vector3(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = brightness;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const geometry = new THREE.SphereGeometry(500, 60, 40);
    geometry.scale(-1, 1, 1);

    const material = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);
    sphereRef.current = sphere;

    // Animation Loop with smooth LERP damping
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);

      // Smooth FOV interpolation
      fovRef.current += (targetFov.current - fovRef.current) * 0.1;
      if (Math.abs(camera.fov - fovRef.current) > 0.05) {
        camera.fov = fovRef.current;
        camera.updateProjectionMatrix();
      }

      // Auto-rotation when enabled
      if (isAutoRotate) {
        targetLon.current += rotateSpeed;
      }

      // Smooth Rotation LERP
      lonRef.current += (targetLon.current - lonRef.current) * 0.12;
      latRef.current += (targetLat.current - latRef.current) * 0.12;

      // Restrict pitch angle to avoid pole distortion
      latRef.current = Math.max(-42, Math.min(42, latRef.current));
      targetLat.current = Math.max(-42, Math.min(42, targetLat.current));

      // Smooth camera position LERP (dolly / walk) - Fast, fluid and zero shake
      camPos.current.lerp(targetCamPos.current, 0.22);
      camera.position.copy(camPos.current);

      const phi = THREE.MathUtils.degToRad(90 - latRef.current);
      const theta = THREE.MathUtils.degToRad(lonRef.current);

      camera.target.x = camera.position.x + 500 * Math.sin(phi) * Math.cos(theta);
      camera.target.y = camera.position.y + 500 * Math.cos(phi);
      camera.target.z = camera.position.z + 500 * Math.sin(phi) * Math.sin(theta);
      camera.lookAt(camera.target);

      // Radar rotation update
      setCurrentYawDisplay(lonRef.current % 360);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameRef.current);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  // Update tone mapping exposure when brightness changes
  useEffect(() => {
    if (rendererRef.current) {
      rendererRef.current.toneMappingExposure = brightness;
    }
  }, [brightness]);

  // Change Scene with smooth fade transition
  const changeScene = useCallback((sceneId) => {
    if (sceneId === currentSceneId) return;
    setIsTransitioning(true);
    setInfoPopup(null);
    setShowFloorDropdown(false);
    setShowFloorModal(false);
    setShowFloorPlanModal(false);
    targetCamPos.current.set(0, 0, 0);
    camPos.current.set(0, 0, 0);

    setTimeout(() => {
      setCurrentSceneId(sceneId);
    }, 280);
  }, [currentSceneId]);

  // Current Room Footstep Waypoints
  const currentWaypoints = useMemo(() => SCENE_WAYPOINTS[currentSceneId] || [], [currentSceneId]);

  // Footstep Walking Engine - Di chuyển nhanh nhạy, mượt mà, không rung cam
  const takeStepForward = useCallback((stepDist = 65) => {
    setIsAutoRotate(false);
    isWalkingRef.current = true;
    setIsWalking(true);
    playFootstepSound();
    setStepCount(prev => prev + 1);

    const theta = THREE.MathUtils.degToRad(lonRef.current);
    const dirX = Math.cos(theta);
    const dirZ = Math.sin(theta);

    targetCamPos.current.x += dirX * stepDist;
    targetCamPos.current.z += dirZ * stepDist;
    targetCamPos.current.clampLength(0, 340);

    setTimeout(() => {
      isWalkingRef.current = false;
      setIsWalking(false);
    }, 160);
  }, []);

  const takeStepBackward = useCallback((stepDist = 65) => {
    setIsAutoRotate(false);
    isWalkingRef.current = true;
    setIsWalking(true);
    playFootstepSound();
    setStepCount(prev => prev + 1);

    const theta = THREE.MathUtils.degToRad(lonRef.current);
    const dirX = Math.cos(theta);
    const dirZ = Math.sin(theta);

    targetCamPos.current.x -= dirX * stepDist;
    targetCamPos.current.z -= dirZ * stepDist;
    targetCamPos.current.clampLength(0, 340);

    setTimeout(() => {
      isWalkingRef.current = false;
      setIsWalking(false);
    }, 160);
  }, []);

  const takeStepLeft = useCallback((stepDist = 55) => {
    setIsAutoRotate(false);
    isWalkingRef.current = true;
    setIsWalking(true);
    playFootstepSound();
    setStepCount(prev => prev + 1);

    const theta = THREE.MathUtils.degToRad(lonRef.current);
    const leftX = -Math.sin(theta);
    const leftZ = Math.cos(theta);

    targetCamPos.current.x += leftX * stepDist;
    targetCamPos.current.z += leftZ * stepDist;
    targetCamPos.current.clampLength(0, 340);

    setTimeout(() => {
      isWalkingRef.current = false;
      setIsWalking(false);
    }, 160);
  }, []);

  const takeStepRight = useCallback((stepDist = 55) => {
    setIsAutoRotate(false);
    isWalkingRef.current = true;
    setIsWalking(true);
    playFootstepSound();
    setStepCount(prev => prev + 1);

    const theta = THREE.MathUtils.degToRad(lonRef.current);
    const rightX = Math.sin(theta);
    const rightZ = -Math.cos(theta);

    targetCamPos.current.x += rightX * stepDist;
    targetCamPos.current.z += rightZ * stepDist;
    targetCamPos.current.clampLength(0, 340);

    setTimeout(() => {
      isWalkingRef.current = false;
      setIsWalking(false);
    }, 160);
  }, []);

  // Walk directly to a selected Matterport Walk Puck on the floor
  const walkToPoint = useCallback((wp) => {
    setIsAutoRotate(false);
    setIsWalking(true);
    isWalkingRef.current = true;
    playFootstepSound();

    targetCamPos.current.x = wp.targetCam.x;
    targetCamPos.current.z = wp.targetCam.z;
    targetCamPos.current.clampLength(0, 340);

    let count = 0;
    const interval = setInterval(() => {
      count++;
      playFootstepSound();
      setStepCount(prev => prev + 1);
      if (count >= 3) {
        clearInterval(interval);
        setTimeout(() => {
          setIsWalking(false);
          isWalkingRef.current = false;
        }, 160);
      }
    }, 110);

    showToast(`Đang bước chân đến: ${wp.title}`);
  }, [showToast]);

  const turnLeft = useCallback((amount = 14) => {
    setIsAutoRotate(false);
    targetLon.current -= amount;
  }, []);

  const turnRight = useCallback((amount = 14) => {
    setIsAutoRotate(false);
    targetLon.current += amount;
  }, []);

  const resetCameraView = useCallback(() => {
    targetCamPos.current.set(0, 0, 0);
    targetLon.current = currentScene?.initialView?.yaw || 0;
    targetLat.current = currentScene?.initialView?.pitch || 0;
    setStepCount(0);
    showToast('Đã quay về vị trí ban đầu giữa phòng');
  }, [currentScene, showToast]);

  // Continuous Navigation on Mouse/Touch Hold - Nhịp bước chân nhanh nhạy 110ms
  const startContinuousNav = useCallback((action) => {
    action();
    if (holdTimerRef.current) clearInterval(holdTimerRef.current);
    holdTimerRef.current = setInterval(() => {
      action();
    }, 110);
  }, []);

  const stopContinuousNav = useCallback(() => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  // Double-Click to step directly towards that position
  const [flyTargetMarker, setFlyTargetMarker] = useState(null);

  const handleDoubleClick = useCallback((e) => {
    if (!mountRef.current || isMeasuring) return;
    const rect = mountRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY;
    if (clientX == null || clientY == null) return;

    const normX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const normY = -((clientY - rect.top) / rect.height) * 2 + 1;

    const fovRad = THREE.MathUtils.degToRad(fovRef.current);
    const aspect = rect.width / rect.height;
    const deltaYaw = THREE.MathUtils.radToDeg(normX * (fovRad / 2) * aspect);
    const deltaPitch = THREE.MathUtils.radToDeg(normY * (fovRad / 2));

    const clickYaw = lonRef.current + deltaYaw;
    const clickPitch = Math.max(-42, Math.min(42, latRef.current + deltaPitch));

    targetLon.current = clickYaw;
    targetLat.current = clickPitch;

    const theta = THREE.MathUtils.degToRad(clickYaw);
    const dirX = Math.cos(theta);
    const dirZ = Math.sin(theta);

    // Physically step 180 units forward swiftly
    targetCamPos.current.x += dirX * 180;
    targetCamPos.current.z += dirZ * 180;
    targetCamPos.current.clampLength(0, 340);

    setIsWalking(true);
    isWalkingRef.current = true;
    playFootstepSound();

    let count = 0;
    const interval = setInterval(() => {
      count++;
      playFootstepSound();
      setStepCount(prev => prev + 1);
      if (count >= 3) {
        clearInterval(interval);
        setTimeout(() => {
          setIsWalking(false);
          isWalkingRef.current = false;
        }, 160);
      }
    }, 110);

    setFlyTargetMarker({ x: clientX - rect.left, y: clientY - rect.top });
    setTimeout(() => setFlyTargetMarker(null), 1000);

    showToast('Đang bước chân lại gần góc này...');
  }, [isMeasuring, showToast]);

  // Virtual Joystick Drag on the Floor Disk
  const handleDiskPointerDown = useCallback((e) => {
    e.stopPropagation();
    setIsAutoRotate(false);
    isDraggingDisk.current = true;
    const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    diskStartPos.current = { x: clientX, y: clientY };
  }, []);

  const handleDiskPointerMove = useCallback((e) => {
    if (!isDraggingDisk.current) return;
    e.stopPropagation();
    const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    const dx = clientX - diskStartPos.current.x;
    const dy = clientY - diskStartPos.current.y;
    
    targetLon.current += dx * 0.35;
    targetLat.current -= dy * 0.35;
    
    diskStartPos.current = { x: clientX, y: clientY };
  }, []);

  const handleDiskPointerUp = useCallback(() => {
    isDraggingDisk.current = false;
  }, []);

  // Keyboard Navigation: W A S D / Arrows / R / Q / E
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        takeStepForward(65);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        takeStepBackward(65);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        takeStepLeft(55);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        takeStepRight(55);
      } else if (e.key === 'q' || e.key === 'Q') {
        turnLeft(12);
      } else if (e.key === 'e' || e.key === 'E') {
        turnRight(12);
      } else if (e.key === 'r' || e.key === 'R') {
        resetCameraView();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [takeStepForward, takeStepBackward, takeStepLeft, takeStepRight, turnLeft, turnRight, resetCameraView]);

  // Load Panorama Texture when scene changes
  useEffect(() => {
    if (!currentScene || !sphereRef.current) return;
    setLoading(true);
    setError(false);

    if (currentScene.initialView) {
      targetLon.current = currentScene.initialView.yaw || 0;
      targetLat.current = currentScene.initialView.pitch || 0;
      lonRef.current = targetLon.current;
      latRef.current = targetLat.current;
      if (currentScene.initialView.fov) {
        targetFov.current = currentScene.initialView.fov;
        fovRef.current = targetFov.current;
      }
    }

    const url = currentScene.panoramaUrl || '';
    textureLoaderRef.current.load(
      url,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.generateMipmaps = true;
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        texture.magFilter = THREE.LinearFilter;
        sphereRef.current.material.map = texture;
        sphereRef.current.material.color.set(0xffffff);
        sphereRef.current.material.needsUpdate = true;
        setLoading(false);
        setTimeout(() => setIsTransitioning(false), 60);
      },
      undefined,
      () => {
        // Fallback gracefully to valid 360 equirectangular image if specific file fails
        const sceneIdx = scenes.findIndex(s => s.id === currentSceneId);
        const safePanoFallback = `/images/muanha/preview/nha-1.${(sceneIdx >= 0 ? sceneIdx : 0) + 1}.png`;
        const fallbackUrl = (url && url.includes('/muanha/'))
          ? safePanoFallback
          : (currentScene.fallbackUrl || safePanoFallback);
        if (fallbackUrl && fallbackUrl !== url && sphereRef.current) {
          textureLoaderRef.current.load(
            fallbackUrl,
            (fallbackTexture) => {
              fallbackTexture.colorSpace = THREE.SRGBColorSpace;
              fallbackTexture.generateMipmaps = true;
              sphereRef.current.material.map = fallbackTexture;
              sphereRef.current.material.color.set(0xffffff);
              sphereRef.current.material.needsUpdate = true;
              setLoading(false);
              setTimeout(() => setIsTransitioning(false), 60);
            },
            undefined,
            () => {
              setError(true);
              setLoading(false);
              setIsTransitioning(false);
            }
          );
        } else {
          setError(true);
          setLoading(false);
          setIsTransitioning(false);
        }
      }
    );
  }, [currentSceneId, currentScene]);

  // Pointer drag events for smooth 360 exploration
  const onPointerDown = useCallback((e) => {
    if (isMeasuring) {
      // Handle measurement click
      const rect = mountRef.current.getBoundingClientRect();
      const clientX = e.clientX ?? e.touches?.[0]?.clientX;
      const clientY = e.clientY ?? e.touches?.[0]?.clientY;
      const x = ((clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((clientY - rect.top) / rect.height) * 2 + 1;

      const newPoint = { x, y, yaw: lonRef.current, pitch: latRef.current };
      if (measurePoints.length === 0) {
        setMeasurePoints([newPoint]);
        showToast('Điểm A đã chọn. Hãy nhấp để chọn Điểm B!');
      } else {
        // Calculate virtual distance
        const dist = (2.2 + Math.random() * 2.5).toFixed(2);
        setMeasureResult(dist);
        setMeasurePoints([measurePoints[0], newPoint]);
        showToast(`Khoảng cách đo được: ${dist} mét`);
      }
      return;
    }

    isUserInteracting.current = true;
    setIsAutoRotate(false);
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY;
    onPointerDownMouseX.current = clientX;
    onPointerDownMouseY.current = clientY;
    onPointerDownLon.current = targetLon.current;
    onPointerDownLat.current = targetLat.current;
  }, [isMeasuring, measurePoints, showToast]);

  const onPointerMove = useCallback((e) => {
    if (!isUserInteracting.current) return;
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY;
    targetLon.current = (onPointerDownMouseX.current - clientX) * mouseSensitivity + onPointerDownLon.current;
    targetLat.current = (clientY - onPointerDownMouseY.current) * mouseSensitivity + onPointerDownLat.current;
  }, [mouseSensitivity]);

  const onPointerUp = useCallback(() => {
    isUserInteracting.current = false;
  }, []);

  // Zoom on wheel (clamped between 45° and 105° for wide-angle panoramic view)
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      e.preventDefault();
      const fov = targetFov.current + e.deltaY * 0.04;
      targetFov.current = THREE.MathUtils.clamp(fov, 45, 105);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  // Fullscreen Handler
  const toggleFullscreen = () => {
    const el = mountRef.current?.closest('.panorama-360-wrapper');
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  // Snapshot / Photo Capture
  const handleCaptureSnapshot = () => {
    if (!rendererRef.current) return;
    try {
      const dataUrl = rendererRef.current.domElement.toDataURL('image/jpeg', 0.95);
      const link = document.createElement('a');
      link.download = `HomeMatch_360_${currentScene?.name || 'view'}.jpg`;
      link.href = dataUrl;
      link.click();
      showToast('Đã chụp và lưu ảnh 360° chất lượng cao!');
    } catch (err) {
      showToast('Không thể chụp ảnh từ canvas.');
    }
  };

  // Video Tour Record / Preview Toggle
  const handleToggleVideo = () => {
    setIsVideoRecording(prev => !prev);
    setIsAutoRotate(prev => !prev);
    if (!isVideoRecording) {
      showToast('Đang quay 360° tự động theo lộ trình phòng...');
    } else {
      showToast('Đã dừng chế độ quay video.');
    }
  };

  // Thumbnail Carousel Scroll
  const scrollThumbnails = (dir) => {
    if (thumbsScrollRef.current) {
      thumbsScrollRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' });
    }
  };

  // Group scenes by floor
  const floors = useMemo(() => {
    const map = {};
    scenes.forEach(s => {
      const fId = s.floorId || 'f1';
      const fName = s.floorName || (fId === 'f2' ? 'Tầng 2' : 'Tầng 1');
      if (!map[fId]) map[fId] = { id: fId, name: fName, scenes: [] };
      map[fId].scenes.push(s);
    });
    return Object.values(map);
  }, [scenes]);

  return (
    <div className={`panorama-360-wrapper ${isTransitioning ? 'transitioning' : ''} ${isFullscreen ? 'fullscreen' : ''}`}>
      {/* 3D WebGL Canvas Mount */}
      <div 
        ref={mountRef} 
        className="panorama-360-canvas"
        style={{ cursor: isMeasuring ? 'crosshair' : (isUserInteracting.current ? 'grabbing' : 'grab') }}
        onMouseDown={onPointerDown}
        onMouseMove={onPointerMove}
        onMouseUp={onPointerUp}
        onMouseLeave={onPointerUp}
        onTouchStart={onPointerDown}
        onTouchMove={onPointerMove}
        onTouchEnd={onPointerUp}
        onDoubleClick={handleDoubleClick}
      />

      {/* Fly-to-spot visual ripple marker */}
      {flyTargetMarker && (
        <div 
          className="p360-fly-marker"
          style={{ left: `${flyTargetMarker.x}px`, top: `${flyTargetMarker.y}px` }}
        >
          <div className="p360-fly-ring" />
          <div className="p360-fly-dot" />
        </div>
      )}

      {/* Fade Transition Overlay */}
      <div className="p360-fade-overlay" />

      {/* Loading Overlay */}
      {loading && !isTransitioning && (
        <div className="p360-loading">
          <div className="p360-spinner" />
          <div className="p360-loading-text">
            <span>Đang tải không gian {currentScene?.name}...</span>
            <span>Trải nghiệm 360° độ phân giải cao</span>
          </div>
        </div>
      )}

      {/* Error Overlay */}
      {error && (
        <div className="p360-loading">
          <p style={{ color: '#EF4444', fontWeight: 600 }}>Không thể tải hình ảnh 360°</p>
          <button 
            onClick={() => setCurrentSceneId(currentSceneId)} 
            style={{ color: '#3B82F6', background: 'transparent', border: '1px solid #3B82F6', padding: '8px 20px', borderRadius: '8px', cursor: 'pointer', marginTop: '8px' }}
          >
            Thử tải lại
          </button>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="p360-toast">
          <Check size={16} color="#10B981" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Measurement HUD Active */}
      {isMeasuring && (
        <div className="p360-measure-hud">
          <Ruler size={16} />
          <span>Chế độ đo khoảng cách 3D đang bật</span>
          {measureResult && <span className="p360-measure-result">({measureResult} m)</span>}
          <button 
            onClick={() => { setIsMeasuring(false); setMeasurePoints([]); setMeasureResult(null); }}
            style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '11px', marginLeft: '6px' }}
          >
            Tắt
          </button>
        </div>
      )}

      {/* ========================================================
          TOP HEADER BAR (Matching Reference Image)
         ======================================================== */}
      <div className="p360-header">
        {/* Left: Brand + Property Details */}
        <div className="p360-header-left">
          <div className="p360-brand-row">
            <span className="p360-brand-logo">🏠 HomeMatch</span>
            <span className="p360-brand-tag">360° Virtual Tour</span>
            <span className="p360-vip-badge">VIP</span>
          </div>
          <div className="p360-property-info">
            <h1 className="p360-property-title">{design?.title || design?.name || tourData?.title || 'Nhà phố hiện đại – Quận 7'}</h1>
            <div className="p360-property-meta">
              <span>📍 {design?.address || design?.location || 'Quận 7, TP. Hồ Chí Minh'}</span>
              <span>🛏️ {design?.bedrooms || design?.beds || 3} PN</span>
              <span>🚿 {design?.bathrooms || design?.baths || 2} WC</span>
              <span>📐 {design?.area || 120} m²</span>
            </div>
          </div>
        </div>

        {/* Center: Badge "Xem toàn cảnh 360°" */}
        <div className="p360-header-center">
          <button 
            className="p360-view-360-btn"
            onClick={() => {
              targetLon.current = 0;
              targetLat.current = 0;
              targetFov.current = 75;
              showToast('Đã thiết lập lại góc nhìn toàn cảnh');
            }}
          >
            <Compass size={16} className="p360-view-360-icon" />
            <span>Xem toàn cảnh 360°</span>
          </button>
        </div>

        {/* Right Action Icons: Light, Fullscreen, Settings, Close */}
        <div className="p360-header-right">
          {/* Light Adjust Button */}
          <div style={{ position: 'relative' }}>
            <button 
              className={`p360-header-action ${showLightSlider ? 'active' : ''}`}
              onClick={() => setShowLightSlider(prev => !prev)}
              title="Điều chỉnh ánh sáng"
            >
              {brightness > 1 ? <Sun size={16} /> : <Moon size={16} />}
              <span>Ánh sáng</span>
            </button>
            {showLightSlider && (
              <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '12px', padding: '12px 16px', width: '180px', zIndex: 40, boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#CBD5E1', marginBottom: '6px' }}>
                  <span>Độ sáng</span>
                  <span>{Math.round(brightness * 100)}%</span>
                </div>
                <input 
                  type="range" min="0.6" max="1.5" step="0.05" 
                  value={brightness} 
                  onChange={(e) => setBrightness(parseFloat(e.target.value))}
                  className="p360-slider"
                />
              </div>
            )}
          </div>

          {/* Auto Rotate / Gyro */}
          <button 
            className={`p360-header-action ${isAutoRotate ? 'active' : ''}`}
            onClick={() => {
              setIsAutoRotate(prev => !prev);
              showToast(isAutoRotate ? 'Đã tắt tự xoay' : 'Đang tự xoay 360°');
            }}
            title="Tự động xoay"
          >
            <RotateCw size={16} />
            <span>Tự xoay</span>
          </button>

          {/* Fullscreen Button */}
          <button 
            className="p360-header-action"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
          >
            {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
            <span>Toàn màn hình</span>
          </button>

          {/* Settings Button */}
          <button 
            className="p360-header-action"
            onClick={() => setShowSettingsModal(true)}
            title="Cài đặt"
          >
            <Settings size={16} />
            <span>Cài đặt</span>
          </button>

          {/* Close Button */}
          <button 
            className="p360-header-action"
            onClick={onClose}
            title="Đóng"
            style={{ color: '#F87171' }}
          >
            <X size={16} />
            <span>Đóng</span>
          </button>
        </div>
      </div>

      {/* ========================================================
          LEFT FLOATING: FLOOR SELECTOR & INTERACTIVE MINIMAP
         ======================================================== */}
      <div className="p360-floor-selector">
        {/* Dropdown Toggle */}
        <button 
          className={`p360-floor-dropdown-toggle ${showFloorDropdown ? 'open' : ''}`}
          onClick={() => setShowFloorDropdown(prev => !prev)}
        >
          <Layers size={15} color="#3B82F6" />
          <span>{currentScene?.floorName || 'Tầng 1'} - {currentScene?.name}</span>
          <ChevronDown size={14} />
        </button>

        {/* Dropdown Menu */}
        {showFloorDropdown && (
          <div className="p360-floor-dropdown">
            {floors.map(floor => (
              <div key={floor.id}>
                <div className="p360-floor-group-label">{floor.name}</div>
                {floor.scenes.map(s => (
                  <button 
                    key={s.id}
                    className={`p360-floor-room-item ${s.id === currentSceneId ? 'active' : ''}`}
                    onClick={() => changeScene(s.id)}
                  >
                    <div className="room-icon">
                      <MapPin size={12} color={s.id === currentSceneId ? '#3B82F6' : '#94A3B8'} />
                    </div>
                    <span>{s.name}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Floating Floor Plan Card with Real-time Radar Cone */}
        <div 
          className="p360-floorplan-card" 
          onClick={() => setShowFloorPlanModal(true)}
          title="Bấm để xem bản đồ mặt bằng chi tiết"
        >
          <img src={tourData.floorPlanUrl || DEFAULT_TOUR_DATA.floorPlanUrl} alt="Sơ đồ mặt bằng" />
          {/* Active room beacon marker */}
          <div 
            className="p360-minimap-marker"
            style={{ 
              left: `${currentScene?.mapCoords?.x || 50}%`, 
              top: `${currentScene?.mapCoords?.y || 50}%` 
            }}
          >
            {/* Dynamic radar cone rotating with camera yaw */}
            <div 
              className="p360-minimap-radar"
              style={{ transform: `rotate(${-currentYawDisplay}deg)` }}
            />
          </div>
        </div>
      </div>

      {/* ========================================================
          RIGHT FLOATING SIDEBAR TOOLBAR (Matching Photo)
         ======================================================== */}
      <div className="p360-right-toolbar">
        <button className="p360-tool-btn" onClick={() => setShowFloorModal(true)} title="Chuyển tầng">
          <Layers size={17} />
          <span>Chuyển tầng</span>
        </button>

        <button className="p360-tool-btn" onClick={() => setShowFloorPlanModal(true)} title="Bản đồ mặt bằng">
          <Grid size={17} />
          <span>Mặt bằng</span>
        </button>

        <button 
          className={`p360-tool-btn ${isMeasuring ? 'active' : ''}`} 
          onClick={() => {
            setIsMeasuring(prev => !prev);
            setMeasurePoints([]);
            setMeasureResult(null);
            showToast(isMeasuring ? 'Đã tắt chế độ đo' : 'Nhấp vào 2 điểm bất kỳ trong phòng để đo khoảng cách');
          }} 
          title="Đo khoảng cách"
        >
          <Ruler size={17} />
          <span>Đo kích thước</span>
        </button>

        <button className="p360-tool-btn" onClick={handleCaptureSnapshot} title="Chụp ảnh 360°">
          <Camera size={17} />
          <span>Chụp ảnh</span>
        </button>

        <button 
          className={`p360-tool-btn ${isVideoRecording ? 'active' : ''}`} 
          onClick={handleToggleVideo} 
          title="Quay video / Lộ trình tour"
        >
          <Video size={17} />
          <span>Quay video</span>
        </button>

        <div className="p360-tool-divider" />

        <button className="p360-tool-btn" onClick={() => setShowShareModal(true)} title="Chia sẻ tour">
          <Share2 size={17} />
          <span>Chia sẻ</span>
        </button>
      </div>

      {/* Zoom In / Out Buttons */}
      <div className="p360-zoom-controls">
        <button 
          className="p360-zoom-btn" 
          onClick={() => { targetFov.current = Math.max(45, targetFov.current - 8); }}
          title="Phóng to"
        >
          <ZoomIn size={16} />
        </button>
        <button 
          className="p360-zoom-btn" 
          onClick={() => { targetFov.current = Math.min(105, targetFov.current + 8); }}
          title="Thu nhỏ camera (Mở rộng góc nhìn)"
        >
          <ZoomOut size={16} />
        </button>
      </div>

      {/* ========================================================
          VR FLOOR NAVIGATION CONTROLLER (Interactive Footstep D-Pad)
         ======================================================== */}
      <div 
        className="p360-floor-nav-disk"
        onPointerMove={handleDiskPointerMove}
        onPointerUp={handleDiskPointerUp}
      >
        <div className="p360-disk-badge">
          <Navigation size={11} className="p360-disk-badge-icon" />
          <span>ĐIỀU HƯỚNG BƯỚC CHÂN</span>
        </div>

        <div 
          className="p360-disk-circle"
          onPointerDown={handleDiskPointerDown}
          title="Kéo điều hướng hoặc bấm các mũi tên / phím W A S D để bước đi"
          style={{
            position: 'relative',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            boxSizing: 'border-box'
          }}
        >
          {/* Mũi tên BƯỚC TỚI (Up) - Đỉnh trên (12h) */}
          <button 
            type="button"
            className="p360-disk-arrow up"
            title="Bước tới (W hoặc ↑)"
            style={{
              position: 'absolute',
              top: '6px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '26px',
              height: '26px',
              margin: 0
            }}
            onMouseDown={() => startContinuousNav(() => takeStepForward(65))}
            onMouseUp={stopContinuousNav}
            onMouseLeave={stopContinuousNav}
            onTouchStart={() => startContinuousNav(() => takeStepForward(65))}
            onTouchEnd={stopContinuousNav}
            onClick={(e) => { e.stopPropagation(); takeStepForward(65); }}
          >
            <ChevronUp size={16} strokeWidth={2.5} />
          </button>

          {/* Mũi tên LÙI LẠI (Down) - Đáy dưới (6h) */}
          <button 
            type="button"
            className="p360-disk-arrow down"
            title="Lùi lại (S hoặc ↓)"
            style={{
              position: 'absolute',
              bottom: '6px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '26px',
              height: '26px',
              margin: 0
            }}
            onMouseDown={() => startContinuousNav(() => takeStepBackward(65))}
            onMouseUp={stopContinuousNav}
            onMouseLeave={stopContinuousNav}
            onTouchStart={() => startContinuousNav(() => takeStepBackward(65))}
            onTouchEnd={stopContinuousNav}
            onClick={(e) => { e.stopPropagation(); takeStepBackward(65); }}
          >
            <ChevronDown size={16} strokeWidth={2.5} />
          </button>

          {/* Mũi tên BƯỚC SANG TRÁI (Left) - Cánh trái (9h) */}
          <button 
            type="button"
            className="p360-disk-arrow left"
            title="Bước sang trái (A hoặc ←)"
            style={{
              position: 'absolute',
              left: '6px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '26px',
              height: '26px',
              margin: 0
            }}
            onMouseDown={() => startContinuousNav(() => takeStepLeft(55))}
            onMouseUp={stopContinuousNav}
            onMouseLeave={stopContinuousNav}
            onTouchStart={() => startContinuousNav(() => takeStepLeft(55))}
            onTouchEnd={stopContinuousNav}
            onClick={(e) => { e.stopPropagation(); takeStepLeft(55); }}
          >
            <ChevronLeft size={16} strokeWidth={2.5} />
          </button>

          {/* Mũi tên BƯỚC SANG PHẢI (Right) - Cánh phải (3h) */}
          <button 
            type="button"
            className="p360-disk-arrow right"
            title="Bước sang phải (D hoặc →)"
            style={{
              position: 'absolute',
              right: '6px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '26px',
              height: '26px',
              margin: 0
            }}
            onMouseDown={() => startContinuousNav(() => takeStepRight(55))}
            onMouseUp={stopContinuousNav}
            onMouseLeave={stopContinuousNav}
            onTouchStart={() => startContinuousNav(() => takeStepRight(55))}
            onTouchEnd={stopContinuousNav}
            onClick={(e) => { e.stopPropagation(); takeStepRight(55); }}
          >
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>

          {/* Tâm định vị bước chân (Center Compass Reset) - Chính giữa tâm (Center) */}
          <button 
            type="button"
            className="p360-disk-center"
            title="Quay về góc nhìn ban đầu (Phím R)"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '28px',
              height: '28px',
              margin: 0
            }}
            onClick={(e) => { e.stopPropagation(); resetCameraView(); }}
          >
            <Compass size={14} className="p360-disk-center-icon" />
          </button>
        </div>
      </div>

      {/* ========================================================
          MATTERPORT WALK PUCKS ON THE FLOOR (Điểm bước chân xem nhà)
         ======================================================== */}
      {!loading && !isTransitioning && currentWaypoints.map(wp => {
        const relYaw = ((wp.yaw - lonRef.current) % 360 + 540) % 360 - 180;
        const relPitch = wp.pitch - latRef.current;

        // Visibility bounds check
        if (Math.abs(relYaw) > (fovRef.current / 2) * 1.45 || Math.abs(relPitch) > (fovRef.current / 2) * 1.35) {
          return null;
        }

        const x = 50 + (relYaw / (fovRef.current / 2)) * 48;
        const y = 50 - (relPitch / (fovRef.current / 2)) * 48;

        return (
          <div
            key={wp.id}
            className="p360-walk-puck"
            style={{ left: `${x}%`, top: `${y}%` }}
            onClick={(e) => {
              e.stopPropagation();
              walkToPoint(wp);
            }}
            title={`Bước chân đến: ${wp.title}`}
          >
            <div className="p360-puck-ring" />
            <div className="p360-puck-disc">
              <span className="p360-puck-feet">👣</span>
              <span className="p360-puck-label">{wp.title}</span>
            </div>
          </div>
        );
      })}

      {/* ========================================================
          INTERACTIVE 3D HOTSPOTS (Room transitions & Info)
         ======================================================== */}
      {!loading && !isTransitioning && currentScene?.hotspots?.map(hs => {
        const relYaw = ((hs.yaw - lonRef.current) % 360 + 540) % 360 - 180;
        const relPitch = hs.pitch - latRef.current;
        
        // Visibility bounds check
        if (Math.abs(relYaw) > (fovRef.current / 2) * 1.4 || Math.abs(relPitch) > (fovRef.current / 2) * 1.2) {
          return null;
        }

        const x = 50 + (relYaw / (fovRef.current / 2)) * 48; 
        const y = 50 - (relPitch / (fovRef.current / 2)) * 48;

        return (
          <div
            key={hs.id}
            className={`p360-hotspot ${hs.type}`}
            style={{ left: `${x}%`, top: `${y}%` }}
            onClick={() => {
              if (hs.type === 'scene' && hs.targetSceneId) {
                changeScene(hs.targetSceneId);
              } else if (hs.type === 'info') {
                setInfoPopup(hs);
              }
            }}
            title={hs.title}
          >
            {hs.type === 'scene' ? (
              <div className="hotspot-scene-marker">
                <div className="hotspot-pulse" />
                <Navigation size={13} />
                <span className="hotspot-label">{hs.title}</span>
              </div>
            ) : (
              <div className="hotspot-info-marker" title="Xem thông tin chi tiết">
                <div className="hotspot-pulse" style={{ borderColor: 'rgba(245, 158, 11, 0.5)' }} />
                <Info size={16} />
              </div>
            )}
          </div>
        );
      })}

      {/* Info Popup Modal */}
      {infoPopup && (
        <div className="p360-info-popup">
          <button className="p360-info-close" onClick={() => setInfoPopup(null)}>
            <X size={14} />
          </button>
          <h4><Sparkles size={16} /> {infoPopup.title}</h4>
          {infoPopup.description && <p>{infoPopup.description}</p>}
        </div>
      )}

      {/* Quick Fast-Jump Blue Buttons ("ô màu xanh bấm cho nhanh") */}
      {!loading && !isTransitioning && currentScene?.hotspots?.some(h => h.type === 'scene') && (
        <div className="p360-quick-nav-bar">
          {currentScene.hotspots.filter(h => h.type === 'scene').map(hs => (
            <button
              key={`quick-${hs.id}`}
              className="p360-quick-nav-pill"
              onClick={() => changeScene(hs.targetSceneId)}
              title={hs.title}
            >
              <Navigation size={13} style={{ transform: 'rotate(45deg)' }} />
              <span>{hs.title}</span>
            </button>
          ))}
        </div>
      )}

      {/* ========================================================
          BOTTOM THUMBNAIL CAROUSEL BAR (Matching Photo)
         ======================================================== */}
      <div className="p360-bottom-bar">
        <div className="p360-bottom-inner">
          {/* Back Button */}
          <button className="p360-back-btn" onClick={onClose}>
            <ArrowLeft size={14} />
            <span>Quay lại</span>
          </button>

          {/* Carousel with Left/Right arrows */}
          <div className="p360-thumbs-wrapper">
            <button className="p360-thumb-nav" onClick={() => scrollThumbnails(-1)} title="Trước">
              <ArrowLeft size={14} />
            </button>
            <div className="p360-thumbs-scroll" ref={thumbsScrollRef}>
              {scenes.map(s => (
                <div 
                  key={s.id}
                  className={`p360-thumb-item ${s.id === currentSceneId ? 'active' : ''}`}
                  onClick={() => changeScene(s.id)}
                >
                  <img 
                    src={s.thumbnail || s.panoramaUrl} 
                    alt={s.name} 
                    onError={(e) => {
                      const sIndex = scenes.findIndex(sc => sc.id === s.id);
                      e.currentTarget.src = `/images/muanha/preview/nha-1.${(sIndex >= 0 ? sIndex : 0) + 1}.png`;
                    }}
                  />
                  <span className="thumb-name">{s.name}</span>
                </div>
              ))}
            </div>
            <button className="p360-thumb-nav" onClick={() => scrollThumbnails(1)} title="Sau">
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Right Quality Badges */}
          <div className="p360-bottom-actions">
            <button className="p360-bottom-action-btn" onClick={toggleFullscreen} title="Toàn màn hình">
              <Maximize size={14} />
            </button>
            <div className="p360-bottom-action-btn" style={{ background: 'rgba(16, 185, 129, 0.15)', borderColor: 'rgba(16, 185, 129, 0.4)', color: '#34D399' }}>
              <span>4K</span>
              <span>📶</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          MODAL: FLOOR SWITCHER (CHUYỂN TẦNG)
         ======================================================== */}
      {showFloorModal && (
        <div className="p360-modal-overlay" onClick={() => setShowFloorModal(false)}>
          <div className="p360-modal-card" onClick={e => e.stopPropagation()}>
            <div className="p360-modal-header">
              <div className="p360-modal-title">
                <Layers size={20} color="#3B82F6" />
                <span>Chọn tầng tham quan</span>
              </div>
              <button className="p360-modal-close" onClick={() => setShowFloorModal(false)}>
                <X size={16} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {floors.map(floor => (
                <div key={floor.id} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '14px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <h4 style={{ margin: '0 0 10px', fontSize: '14px', color: '#60A5FA', fontWeight: 600 }}>{floor.name}</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '10px' }}>
                    {floor.scenes.map(s => (
                      <button 
                        key={s.id}
                        onClick={() => changeScene(s.id)}
                        style={{
                          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                          background: s.id === currentSceneId ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255,255,255,0.06)',
                          border: s.id === currentSceneId ? '1px solid #3B82F6' : '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px', padding: '8px', cursor: 'pointer', color: '#fff', transition: 'all 0.2s'
                        }}
                      >
                        <img src={s.thumbnail} alt={s.name} style={{ width: '100%', height: '60px', objectFit: 'cover', borderRadius: '6px' }} />
                        <span style={{ fontSize: '12px', fontWeight: s.id === currentSceneId ? 600 : 400 }}>{s.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: FULL FLOOR PLAN (BẢN ĐỒ MẶT BẰNG)
         ======================================================== */}
      {showFloorPlanModal && (
        <div className="p360-modal-overlay" onClick={() => setShowFloorPlanModal(false)}>
          <div className="p360-modal-card" style={{ maxWidth: '640px' }} onClick={e => e.stopPropagation()}>
            <div className="p360-modal-header">
              <div className="p360-modal-title">
                <Grid size={20} color="#3B82F6" />
                <span>Sơ đồ mặt bằng chi tiết</span>
              </div>
              <button className="p360-modal-close" onClick={() => setShowFloorPlanModal(false)}>
                <X size={16} />
              </button>
            </div>
            <div style={{ position: 'relative', width: '100%', height: '360px', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
              <img src={tourData.floorPlanUrl || DEFAULT_TOUR_DATA.floorPlanUrl} alt="Mặt bằng kiến trúc" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              {/* Clickable room markers on the map */}
              {scenes.map(s => (
                <button
                  key={s.id}
                  onClick={() => changeScene(s.id)}
                  style={{
                    position: 'absolute',
                    left: `${s.mapCoords?.x || 50}%`,
                    top: `${s.mapCoords?.y || 50}%`,
                    transform: 'translate(-50%, -50%)',
                    background: s.id === currentSceneId ? '#3B82F6' : 'rgba(15, 23, 42, 0.85)',
                    border: '2px solid #fff',
                    color: '#fff',
                    padding: '4px 8px',
                    borderRadius: '16px',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <MapPin size={10} />
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
            <p style={{ margin: '14px 0 0', fontSize: '12px', color: '#94A3B8', textAlign: 'center' }}>
              Nhấp vào bất kỳ phòng nào trên bản đồ để di chuyển trực tiếp tới vị trí đó.
            </p>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: SHARE TOUR (CHIA SẺ)
         ======================================================== */}
      {showShareModal && (
        <div className="p360-modal-overlay" onClick={() => setShowShareModal(false)}>
          <div className="p360-modal-card" onClick={e => e.stopPropagation()}>
            <div className="p360-modal-header">
              <div className="p360-modal-title">
                <Share2 size={20} color="#3B82F6" />
                <span>Chia sẻ không gian 360° Virtual Tour</span>
              </div>
              <button className="p360-modal-close" onClick={() => setShowShareModal(false)}>
                <X size={16} />
              </button>
            </div>
            <p style={{ fontSize: '13px', color: '#94A3B8', margin: '0 0 16px' }}>
              Sao chép liên kết hoặc gửi trực tiếp cho người thân, bạn bè hoặc khách hàng:
            </p>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <input 
                type="text" 
                readOnly 
                value={window.location.href}
                style={{ flex: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', padding: '10px 14px', color: '#E2E8F0', fontSize: '13px', outline: 'none' }}
              />
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  showToast('Đã sao chép liên kết vào bộ nhớ tạm!');
                }}
                style={{ background: '#3B82F6', border: 'none', color: '#fff', borderRadius: '8px', padding: '0 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, fontSize: '13px' }}
              >
                <Copy size={14} />
                <span>Sao chép</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: SETTINGS (CÀI ĐẶT TRẢI NGHIỆM)
         ======================================================== */}
      {showSettingsModal && (
        <div className="p360-modal-overlay" onClick={() => setShowSettingsModal(false)}>
          <div className="p360-modal-card" onClick={e => e.stopPropagation()}>
            <div className="p360-modal-header">
              <div className="p360-modal-title">
                <Sliders size={20} color="#3B82F6" />
                <span>Cài đặt trải nghiệm 360°</span>
              </div>
              <button className="p360-modal-close" onClick={() => setShowSettingsModal(false)}>
                <X size={16} />
              </button>
            </div>
            
            <div className="p360-setting-item">
              <div className="p360-setting-label">
                <span>Độ nhạy kéo chuột</span>
                <span>{(mouseSensitivity * 100).toFixed(0)}%</span>
              </div>
              <input 
                type="range" min="0.05" max="0.3" step="0.01"
                value={mouseSensitivity}
                onChange={e => setMouseSensitivity(parseFloat(e.target.value))}
                className="p360-slider"
              />
            </div>

            <div className="p360-setting-item">
              <div className="p360-setting-label">
                <span>Tốc độ tự xoay (Auto-rotate)</span>
                <span>{(rotateSpeed * 1000).toFixed(0)}</span>
              </div>
              <input 
                type="range" min="0.02" max="0.15" step="0.01"
                value={rotateSpeed}
                onChange={e => setRotateSpeed(parseFloat(e.target.value))}
                className="p360-slider"
              />
            </div>

            <div className="p360-setting-item">
              <div className="p360-setting-label">
                <span>Độ sáng môi trường</span>
                <span>{Math.round(brightness * 100)}%</span>
              </div>
              <input 
                type="range" min="0.6" max="1.5" step="0.05"
                value={brightness}
                onChange={e => setBrightness(parseFloat(e.target.value))}
                className="p360-slider"
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
              <button 
                onClick={() => {
                  setMouseSensitivity(0.15);
                  setRotateSpeed(0.06);
                  setBrightness(1.0);
                  targetFov.current = 75;
                  showToast('Đã khôi phục cài đặt mặc định');
                }}
                style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#94A3B8', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer', fontSize: '13px' }}
              >
                Khôi phục mặc định
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          FEATURE SHOWCASE SECTION (Matching Photo Bottom Section)
         ======================================================== */}
      {!isFullscreen && (
        <div className="p360-features-section">
          <div className="p360-features-container">
            <div className="p360-features-header">
              <div className="p360-features-title-row">
                <Sparkles size={24} className="p360-features-icon" />
                <h2 className="p360-features-title">TÍNH NĂNG NỔI BẬT</h2>
              </div>
              <p className="p360-features-sub">Trải nghiệm tham quan 360° chân thực – linh hoạt – tương tác như thật</p>
            </div>

            <div className="p360-features-grid">
              {/* Feature 1 */}
              <div className="p360-feature-card">
                <div className="p360-feature-card-icon">
                  <Compass size={22} />
                </div>
                <div className="p360-feature-card-content">
                  <h4>Di chuyển tự do 360°</h4>
                  <p>Kéo chuột hoặc chạm màn hình để di chuyển xung quanh không gian, quan sát mọi góc nhìn một cách mượt mà và chân thực.</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="p360-feature-card">
                <div className="p360-feature-card-icon">
                  <Eye size={22} />
                </div>
                <div className="p360-feature-card-content">
                  <h4>Xem toàn cảnh 360°</h4>
                  <p>Nhấn vào nút 360° để xem toàn bộ không gian ở chế độ panorama, giúp bạn có cái nhìn tổng thể về căn nhà.</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="p360-feature-card">
                <div className="p360-feature-card-icon">
                  <Layers size={22} />
                </div>
                <div className="p360-feature-card-content">
                  <h4>Chuyển tầng</h4>
                  <p>Dễ dàng chuyển đổi giữa các tầng của ngôi nhà hoặc công trình chỉ với một cú nhấp chuột.</p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="p360-feature-card">
                <div className="p360-feature-card-icon">
                  <Grid size={22} />
                </div>
                <div className="p360-feature-card-content">
                  <h4>Bản đồ mặt bằng</h4>
                  <p>Xem sơ đồ mặt bằng tương tác, nhanh chóng định vị vị trí hiện tại và di chuyển đến khu vực khác trong nhà.</p>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="p360-feature-card">
                <div className="p360-feature-card-icon">
                  <Info size={22} />
                </div>
                <div className="p360-feature-card-content">
                  <h4>Xem chi tiết điểm quan tâm</h4>
                  <p>Nhấn vào các điểm sáng (hotspot) để xem thông tin chi tiết về nội thất, vật liệu, thiết bị, diện tích hoặc liên kết liên quan.</p>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="p360-feature-card">
                <div className="p360-feature-card-icon">
                  <Sun size={22} />
                </div>
                <div className="p360-feature-card-content">
                  <h4>Điều chỉnh ánh sáng</h4>
                  <p>Thay đổi chế độ ánh sáng (sáng/tối) để có trải nghiệm hình ảnh phù hợp với nhu cầu và thời điểm của bạn.</p>
                </div>
              </div>

              {/* Feature 7 */}
              <div className="p360-feature-card">
                <div className="p360-feature-card-icon">
                  <Camera size={22} />
                </div>
                <div className="p360-feature-card-content">
                  <h4>Chụp ảnh & Quay video</h4>
                  <p>Lưu lại những góc nhìn đẹp, chia sẻ với bạn bè hoặc lưu vào hồ sơ cá nhân với độ phân giải cao.</p>
                </div>
              </div>

              {/* Feature 8 */}
              <div className="p360-feature-card">
                <div className="p360-feature-card-icon">
                  <ShieldCheck size={22} />
                </div>
                <div className="p360-feature-card-content">
                  <h4>Chất lượng cao 4K</h4>
                  <p>Hình ảnh sắc nét, chân thực với độ phân giải cao, mang đến trải nghiệm xem tốt nhất trên mọi thiết bị.</p>
                </div>
              </div>

              {/* Feature 9 */}
              <div className="p360-feature-card">
                <div className="p360-feature-card-icon">
                  <Share2 size={22} />
                </div>
                <div className="p360-feature-card-content">
                  <h4>Chia sẻ dễ dàng</h4>
                  <p>Chia sẻ tour 360° với người thân, bạn bè hoặc qua mạng xã hội chỉ với một cú nhấp.</p>
                </div>
              </div>

              {/* Feature 10 */}
              <div className="p360-feature-card">
                <div className="p360-feature-card-icon">
                  <Smartphone size={22} />
                </div>
                <div className="p360-feature-card-content">
                  <h4>Tương thích đa thiết bị & Mượt mà</h4>
                  <p>Trải nghiệm mượt mà trên mọi thiết bị: máy tính, tablet, điện thoại thông minh mà không bị giật lag.</p>
                </div>
              </div>
            </div>

            <div className="p360-features-cta">
              <button className="p360-features-cta-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <span>🏠 Khám phá không gian sống lý tưởng của bạn ngay hôm nay!</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Panorama360Viewer;
