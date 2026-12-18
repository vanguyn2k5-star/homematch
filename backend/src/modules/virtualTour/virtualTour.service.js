const { getPool, sql } = require('../../config/database');

const DEFAULT_TOUR = {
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

let tablesEnsured = false;
const ensureTables = async (pool) => {
  if (tablesEnsured || !pool) return;
  try {
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'VirtualTours')
      BEGIN
        CREATE TABLE VirtualTours (
            TourId INT IDENTITY(1,1) PRIMARY KEY,
            PropertyId INT NULL,
            DesignId INT NULL,
            Title NVARCHAR(255) NOT NULL,
            Provider NVARCHAR(50) DEFAULT 'real-360',
            StartingSceneId NVARCHAR(100) NOT NULL,
            TotalFloors INT DEFAULT 2,
            FloorPlanUrl NVARCHAR(500) NULL,
            CreatedAt DATETIME DEFAULT GETDATE()
        );
      END

      IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'VirtualTourScenes')
      BEGIN
        CREATE TABLE VirtualTourScenes (
            SceneId NVARCHAR(100) PRIMARY KEY,
            TourId INT NOT NULL,
            Name NVARCHAR(255) NOT NULL,
            Type NVARCHAR(50) DEFAULT 'interior',
            FloorId NVARCHAR(50) DEFAULT 'f1',
            FloorName NVARCHAR(100) DEFAULT N'Tầng 1',
            PanoramaUrl NVARCHAR(500) NOT NULL,
            ThumbnailUrl NVARCHAR(500) NULL,
            InitialYaw FLOAT DEFAULT 0,
            InitialPitch FLOAT DEFAULT 0,
            InitialFov FLOAT DEFAULT 75,
            OrderIndex INT DEFAULT 0
        );
      END

      IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'VirtualTourHotspots')
      BEGIN
        CREATE TABLE VirtualTourHotspots (
            HotspotId NVARCHAR(100) PRIMARY KEY,
            SceneId NVARCHAR(100) NOT NULL,
            Type NVARCHAR(50) DEFAULT 'scene',
            Yaw FLOAT NOT NULL,
            Pitch FLOAT NOT NULL,
            TargetSceneId NVARCHAR(100) NULL,
            Title NVARCHAR(255) NOT NULL,
            Description NVARCHAR(MAX) NULL
        );
      END
    `);
    tablesEnsured = true;
  } catch (err) {
    console.error('Error ensuring VirtualTour tables:', err.message);
  }
};

const photoLabels = [
  'Mặt tiền chính ngôi nhà',
  'Phòng khách sang trọng',
  'Khu vực bếp & bàn ăn gia đình',
  'Phòng ngủ Master ấm cúng',
  'Phòng ngủ thứ 2 tiện nghi',
  'Phòng tắm Master hiện đại',
  'Sân thượng & không gian thư giãn',
  'Sân vườn xanh mát & tiểu cảnh',
  'Ban công thoáng đãng đón ánh sáng',
  'Góc làm việc & đọc sách yên tĩnh'
];

const getPropertyTourFallback = (propertyId) => {
  const houseNumMap = { 6: 1, 5: 2, 2: 3, 1: 4 };
  const houseNum = houseNumMap[propertyId] || ((((parseInt(propertyId, 10) || 1) - 1) % 4) + 1);
  const previews = Array.from({ length: 10 }, (_, i) => `/images/muanha/preview/nha-${houseNum}.${i + 1}.png`);
  const fallbackCover = `/images/muanha/nha-${houseNum}.jpg`;

  return {
    enabled: true,
    provider: 'real-360',
    title: `Nhà phố hiện đại (Mã số ${houseNum})`,
    startingSceneId: 'scene-1',
    floorPlanUrl: '/images/muanha/map-bg.jpg',
    totalFloors: 3,
    scenes: [
      {
        id: 'scene-1',
        name: `${photoLabels[0]} (1)`,
        type: 'exterior',
        floorId: 'f1',
        floorName: 'Tầng 1 (Ngoại cảnh)',
        panoramaUrl: previews[0],
        thumbnail: previews[0],
        fallbackUrl: fallbackCover,
        initialView: { yaw: 0, pitch: 0, fov: 75 },
        mapCoords: { x: 15, y: 85 },
        hotspots: [
          { id: 'hs-1-to-2', type: 'scene', yaw: 0, pitch: -6, targetSceneId: 'scene-2', title: 'Bước vào phòng khách (2)' },
          { id: 'hs-1-to-8', type: 'scene', yaw: 35, pitch: -6, targetSceneId: 'scene-8', title: 'Đến sân vườn tiểu cảnh (8)' }
        ]
      },
      {
        id: 'scene-2',
        name: `${photoLabels[1]} (2)`,
        type: 'interior',
        floorId: 'f1',
        floorName: 'Tầng 1',
        panoramaUrl: previews[1],
        thumbnail: previews[1],
        fallbackUrl: fallbackCover,
        initialView: { yaw: 0, pitch: 0, fov: 75 },
        mapCoords: { x: 30, y: 65 },
        hotspots: [
          { id: 'hs-2-to-3', type: 'scene', yaw: 20, pitch: -6, targetSceneId: 'scene-3', title: 'Đến khu vực bếp & bàn ăn (3)' },
          { id: 'hs-2-to-1', type: 'scene', yaw: -180, pitch: -6, targetSceneId: 'scene-1', title: 'Quay lại mặt tiền (1)' }
        ]
      },
      {
        id: 'scene-3',
        name: `${photoLabels[2]} (3)`,
        type: 'interior',
        floorId: 'f1',
        floorName: 'Tầng 1',
        panoramaUrl: previews[2],
        thumbnail: previews[2],
        fallbackUrl: fallbackCover,
        initialView: { yaw: 0, pitch: 0, fov: 75 },
        mapCoords: { x: 65, y: 65 },
        hotspots: [
          { id: 'hs-3-to-4', type: 'scene', yaw: 25, pitch: -6, targetSceneId: 'scene-4', title: 'Lên phòng ngủ Master tầng 2 (4)' },
          { id: 'hs-3-to-2', type: 'scene', yaw: -160, pitch: -6, targetSceneId: 'scene-2', title: 'Quay lại phòng khách (2)' }
        ]
      },
      {
        id: 'scene-4',
        name: `${photoLabels[3]} (4)`,
        type: 'interior',
        floorId: 'f2',
        floorName: 'Tầng 2',
        panoramaUrl: previews[3],
        thumbnail: previews[3],
        fallbackUrl: fallbackCover,
        initialView: { yaw: 0, pitch: 0, fov: 75 },
        mapCoords: { x: 35, y: 35 },
        hotspots: [
          { id: 'hs-4-to-5', type: 'scene', yaw: 20, pitch: -6, targetSceneId: 'scene-5', title: 'Sang phòng ngủ 2 (5)' },
          { id: 'hs-4-to-3', type: 'scene', yaw: -170, pitch: -6, targetSceneId: 'scene-3', title: 'Xuống phòng bếp tầng 1 (3)' }
        ]
      },
      {
        id: 'scene-5',
        name: `${photoLabels[4]} (5)`,
        type: 'interior',
        floorId: 'f2',
        floorName: 'Tầng 2',
        panoramaUrl: previews[4],
        thumbnail: previews[4],
        fallbackUrl: fallbackCover,
        initialView: { yaw: 0, pitch: 0, fov: 75 },
        mapCoords: { x: 70, y: 35 },
        hotspots: [
          { id: 'hs-5-to-7', type: 'scene', yaw: 30, pitch: -6, targetSceneId: 'scene-7', title: 'Lên sân thượng thư giãn (7)' },
          { id: 'hs-5-to-4', type: 'scene', yaw: -160, pitch: -6, targetSceneId: 'scene-4', title: 'Về lại phòng ngủ Master (4)' }
        ]
      },
      {
        id: 'scene-6',
        name: `${photoLabels[5]} (6)`,
        type: 'room',
        floorId: 'f2',
        floorName: 'Tầng 2',
        panoramaUrl: previews[5],
        thumbnail: previews[5],
        fallbackUrl: fallbackCover,
        initialView: { yaw: 0, pitch: 0, fov: 75 },
        mapCoords: { x: 45, y: 25 },
        hotspots: [
          { id: 'hs-6-to-4', type: 'scene', yaw: -180, pitch: -6, targetSceneId: 'scene-4', title: 'Quay lại phòng ngủ Master (4)' }
        ]
      },
      {
        id: 'scene-7',
        name: `${photoLabels[6]} (7)`,
        type: 'exterior',
        floorId: 'f3',
        floorName: 'Tầng 3 / Sân thượng',
        panoramaUrl: previews[6],
        thumbnail: previews[6],
        fallbackUrl: fallbackCover,
        initialView: { yaw: 0, pitch: 10, fov: 75 },
        mapCoords: { x: 50, y: 15 },
        hotspots: [
          { id: 'hs-7-to-5', type: 'scene', yaw: -170, pitch: -6, targetSceneId: 'scene-5', title: 'Xuống phòng ngủ tầng 2 (5)' }
        ]
      },
      {
        id: 'scene-8',
        name: `${photoLabels[7]} (8)`,
        type: 'exterior',
        floorId: 'f1',
        floorName: 'Tầng 1 (Sân vườn)',
        panoramaUrl: previews[7],
        thumbnail: previews[7],
        fallbackUrl: fallbackCover,
        initialView: { yaw: 0, pitch: 0, fov: 75 },
        mapCoords: { x: 80, y: 85 },
        hotspots: [
          { id: 'hs-8-to-1', type: 'scene', yaw: -40, pitch: -6, targetSceneId: 'scene-1', title: 'Quay lại mặt tiền chính (1)' }
        ]
      },
      {
        id: 'scene-9',
        name: `${photoLabels[8]} (9)`,
        type: 'exterior',
        floorId: 'f2',
        floorName: 'Tầng 2 (Ban công)',
        panoramaUrl: previews[8],
        thumbnail: previews[8],
        fallbackUrl: fallbackCover,
        initialView: { yaw: 0, pitch: 0, fov: 75 },
        mapCoords: { x: 85, y: 35 },
        hotspots: [
          { id: 'hs-9-to-5', type: 'scene', yaw: -180, pitch: -6, targetSceneId: 'scene-5', title: 'Vào lại phòng ngủ 2 (5)' }
        ]
      },
      {
        id: 'scene-10',
        name: `${photoLabels[9]} (10)`,
        type: 'room',
        floorId: 'f1',
        floorName: 'Tầng 1 (Làm việc)',
        panoramaUrl: previews[9],
        thumbnail: previews[9],
        fallbackUrl: fallbackCover,
        initialView: { yaw: 0, pitch: 0, fov: 75 },
        mapCoords: { x: 20, y: 55 },
        hotspots: [
          { id: 'hs-10-to-2', type: 'scene', yaw: -180, pitch: -6, targetSceneId: 'scene-2', title: 'Về lại phòng khách (2)' }
        ]
      }
    ]
  };
};

const getTourByPropertyOrDesign = async ({ propertyId, designId }) => {
  const pool = getPool();
  if (!pool) {
    if (propertyId) return getPropertyTourFallback(propertyId);
    return DEFAULT_TOUR;
  }

  try {
    await ensureTables(pool);

    const req = pool.request();
    let query = 'SELECT TOP 1 * FROM VirtualTours WHERE 1=1';
    if (propertyId) {
      req.input('propId', sql.Int, parseInt(propertyId, 10));
      query += ' AND PropertyId = @propId';
    } else if (designId) {
      req.input('desId', sql.Int, parseInt(designId, 10));
      query += ' AND DesignId = @desId';
    } else {
      query += ' ORDER BY TourId DESC';
    }

    const tourRes = await req.query(query);
    if (!tourRes.recordset || tourRes.recordset.length === 0) {
      if (propertyId) return getPropertyTourFallback(propertyId);
      return DEFAULT_TOUR;
    }

    const tourRow = tourRes.recordset[0];
    const scenesReq = pool.request();
    scenesReq.input('tourId', sql.Int, tourRow.TourId);
    const scenesRes = await scenesReq.query(`
      SELECT * FROM VirtualTourScenes WHERE TourId = @tourId ORDER BY OrderIndex ASC
    `);

    if (!scenesRes.recordset || scenesRes.recordset.length === 0) {
      return { ...DEFAULT_TOUR, title: tourRow.Title || DEFAULT_TOUR.title };
    }

    const sceneIds = scenesRes.recordset.map(s => `'${s.SceneId}'`).join(',');
    const hotspotsRes = await pool.request().query(`
      SELECT * FROM VirtualTourHotspots WHERE SceneId IN (${sceneIds})
    `);

    const hotspotsByScene = {};
    (hotspotsRes.recordset || []).forEach(h => {
      if (!hotspotsByScene[h.SceneId]) hotspotsByScene[h.SceneId] = [];
      hotspotsByScene[h.SceneId].push({
        id: h.HotspotId,
        type: h.Type,
        yaw: h.Yaw,
        pitch: h.Pitch,
        targetSceneId: h.TargetSceneId,
        title: h.Title,
        description: h.Description
      });
    });

    const formattedScenes = scenesRes.recordset.map(s => ({
      id: s.SceneId,
      name: s.Name,
      type: s.Type,
      floorId: s.FloorId,
      floorName: s.FloorName,
      panoramaUrl: s.PanoramaUrl,
      thumbnail: s.ThumbnailUrl || s.PanoramaUrl,
      initialView: {
        yaw: s.InitialYaw || 0,
        pitch: s.InitialPitch || 0,
        fov: s.InitialFov || 75
      },
      hotspots: hotspotsByScene[s.SceneId] || []
    }));

    return {
      enabled: true,
      provider: tourRow.Provider || 'real-360',
      title: tourRow.Title,
      startingSceneId: tourRow.StartingSceneId || formattedScenes[0]?.id,
      floorPlanUrl: tourRow.FloorPlanUrl || DEFAULT_TOUR.floorPlanUrl,
      totalFloors: tourRow.TotalFloors || 2,
      scenes: formattedScenes
    };
  } catch (err) {
    console.error('Error fetching VirtualTour from DB, falling back to default:', err.message);
    if (propertyId) return getPropertyTourFallback(propertyId);
    return DEFAULT_TOUR;
  }
};

module.exports = {
  getTourByPropertyOrDesign,
  DEFAULT_TOUR
};
