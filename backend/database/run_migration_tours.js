require('dotenv').config();
const { connectDB, getPool, sql } = require('../src/config/database');

async function run() {
  await connectDB();
  const pool = getPool();
  console.log('Running Virtual Tours migration...');

  // Create tables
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
            CreatedAt DATETIME DEFAULT GETDATE(),
            UpdatedAt DATETIME DEFAULT GETDATE()
        );
    END
  `);

  await pool.request().query(`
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
  `);

  await pool.request().query(`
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

  // Check if tour already seeded
  const check = await pool.request().query(`SELECT COUNT(*) as cnt FROM VirtualTours WHERE PropertyId = 1 OR Title = N'Nhà phố hiện đại – Quận 7'`);
  if (check.recordset[0].cnt === 0) {
    console.log('Seeding Virtual Tour for Nhà phố hiện đại – Quận 7...');
    const tourRes = await pool.request().query(`
      INSERT INTO VirtualTours (PropertyId, DesignId, Title, Provider, StartingSceneId, TotalFloors, FloorPlanUrl)
      OUTPUT INSERTED.TourId
      VALUES (1, NULL, N'Nhà phố hiện đại – Quận 7', 'real-360', 'scene-living', 2, '/images/muanha/map-bg.jpg')
    `);
    const tourId = tourRes.recordset[0].TourId;

    // Scenes using Property 1 preview photos
    const scenes = [
      {
        id: 'scene-living',
        name: 'Phòng khách (2)',
        type: 'interior',
        floorId: 'f1',
        floorName: 'Tầng 1',
        pano: '/images/muanha/preview/nha-1.2.png',
        thumb: '/images/muanha/preview/nha-1.2.png',
        yaw: 0, pitch: 0, fov: 75, order: 1
      },
      {
        id: 'scene-kitchen',
        name: 'Phòng bếp (3)',
        type: 'interior',
        floorId: 'f1',
        floorName: 'Tầng 1',
        pano: '/images/muanha/preview/nha-1.3.png',
        thumb: '/images/muanha/preview/nha-1.3.png',
        yaw: 0, pitch: 0, fov: 75, order: 2
      },
      {
        id: 'scene-bedroom1',
        name: 'Phòng ngủ Master (4)',
        type: 'interior',
        floorId: 'f2',
        floorName: 'Tầng 2',
        pano: '/images/muanha/preview/nha-1.4.png',
        thumb: '/images/muanha/preview/nha-1.4.png',
        yaw: 0, pitch: 0, fov: 75, order: 3
      },
      {
        id: 'scene-bedroom2',
        name: 'Phòng ngủ 2 (5)',
        type: 'interior',
        floorId: 'f2',
        floorName: 'Tầng 2',
        pano: '/images/muanha/preview/nha-1.5.png',
        thumb: '/images/muanha/preview/nha-1.5.png',
        yaw: 0, pitch: 0, fov: 75, order: 4
      },
      {
        id: 'scene-rooftop',
        name: 'Sân thượng (7)',
        type: 'exterior',
        floorId: 'f2',
        floorName: 'Tầng 2',
        pano: '/images/muanha/preview/nha-1.7.png',
        thumb: '/images/muanha/preview/nha-1.7.png',
        yaw: 0, pitch: 0, fov: 75, order: 5
      },
      {
        id: 'scene-exterior',
        name: 'Mặt tiền chính (1)',
        type: 'exterior',
        floorId: 'f1',
        floorName: 'Tầng 1',
        pano: '/images/muanha/preview/nha-1.1.png',
        thumb: '/images/muanha/preview/nha-1.1.png',
        yaw: 0, pitch: 0, fov: 75, order: 6
      }
    ];

    for (const s of scenes) {
      await pool.request()
        .input('SceneId', sql.NVarChar, s.id)
        .input('TourId', sql.Int, tourId)
        .input('Name', sql.NVarChar, s.name)
        .input('Type', sql.NVarChar, s.type)
        .input('FloorId', sql.NVarChar, s.floorId)
        .input('FloorName', sql.NVarChar, s.floorName)
        .input('PanoramaUrl', sql.NVarChar, s.pano)
        .input('ThumbnailUrl', sql.NVarChar, s.thumb)
        .input('InitialYaw', sql.Float, s.yaw)
        .input('InitialPitch', sql.Float, s.pitch)
        .input('InitialFov', sql.Float, s.fov)
        .input('OrderIndex', sql.Int, s.order)
        .query(`
          INSERT INTO VirtualTourScenes (SceneId, TourId, Name, Type, FloorId, FloorName, PanoramaUrl, ThumbnailUrl, InitialYaw, InitialPitch, InitialFov, OrderIndex)
          VALUES (@SceneId, @TourId, @Name, @Type, @FloorId, @FloorName, @PanoramaUrl, @ThumbnailUrl, @InitialYaw, @InitialPitch, @InitialFov, @OrderIndex)
        `);
    }

    // Hotspots
    const hotspots = [
      { id: 'hs-l-k', sceneId: 'scene-living', type: 'scene', yaw: 110, pitch: -4, targetSceneId: 'scene-kitchen', title: 'Đến phòng bếp', desc: '' },
      { id: 'hs-l-out', sceneId: 'scene-living', type: 'scene', yaw: -170, pitch: -3, targetSceneId: 'scene-exterior', title: 'Ra ngoại cảnh sân trước', desc: '' },
      { id: 'hs-l-info1', sceneId: 'scene-living', type: 'info', yaw: 25, pitch: 8, targetSceneId: null, title: 'Trần giật cấp & Đèn âm trần Philips', desc: 'Hệ trần thạch cao chống ẩm kết hợp dải đèn LED âm trần thông minh Philips Hue điều chỉnh nhiệt độ màu.' },
      
      { id: 'hs-k-l', sceneId: 'scene-kitchen', type: 'scene', yaw: -95, pitch: -4, targetSceneId: 'scene-living', title: 'Về phòng khách', desc: '' },
      { id: 'hs-k-b1', sceneId: 'scene-kitchen', type: 'scene', yaw: 85, pitch: 20, targetSceneId: 'scene-bedroom1', title: 'Lên phòng ngủ Master (Tầng 2)', desc: '' },
      { id: 'hs-k-info1', sceneId: 'scene-kitchen', type: 'info', yaw: 15, pitch: -8, targetSceneId: null, title: 'Đảo bếp & Mặt đá Caesarstone cao cấp', desc: 'Đá thạch anh nhân tạo Caesarstone kháng khuẩn 99.9%, chống trầy xước và chịu nhiệt vượt trội.' },

      { id: 'hs-b1-b2', sceneId: 'scene-bedroom1', type: 'scene', yaw: 175, pitch: -6, targetSceneId: 'scene-bedroom2', title: 'Phòng ngủ 2', desc: '' },
      { id: 'hs-b1-k', sceneId: 'scene-bedroom1', type: 'scene', yaw: -125, pitch: -5, targetSceneId: 'scene-kitchen', title: 'Xuống phòng bếp (Tầng 1)', desc: '' },
      { id: 'hs-b1-info', sceneId: 'scene-bedroom1', type: 'info', yaw: 35, pitch: 2, targetSceneId: null, title: 'Cửa sổ kính Low-E cản nhiệt', desc: 'Kính Low-E 2 lớp cản tia cực tím 95%, cách âm đạt tiêu chuẩn khách sạn 5 sao.' },

      { id: 'hs-b2-b1', sceneId: 'scene-bedroom2', type: 'scene', yaw: 5, pitch: -5, targetSceneId: 'scene-bedroom1', title: 'Phòng ngủ Master', desc: '' },
      { id: 'hs-b2-roof', sceneId: 'scene-bedroom2', type: 'scene', yaw: 90, pitch: 15, targetSceneId: 'scene-rooftop', title: 'Lên sân thượng', desc: '' },

      { id: 'hs-roof-b2', sceneId: 'scene-rooftop', type: 'scene', yaw: -160, pitch: -10, targetSceneId: 'scene-bedroom2', title: 'Xuống phòng ngủ 2', desc: '' },
      { id: 'hs-roof-info', sceneId: 'scene-rooftop', type: 'info', yaw: 45, pitch: -5, targetSceneId: null, title: 'Vườn cây thư giãn trên mái', desc: 'Hệ thống tưới nước tự động thông minh hẹn giờ qua app điện thoại.' },

      { id: 'hs-out-l', sceneId: 'scene-exterior', type: 'scene', yaw: -25, pitch: -4, targetSceneId: 'scene-living', title: 'Bước vào phòng khách', desc: '' }
    ];

    for (const h of hotspots) {
      await pool.request()
        .input('HotspotId', sql.NVarChar, h.id)
        .input('SceneId', sql.NVarChar, h.sceneId)
        .input('Type', sql.NVarChar, h.type)
        .input('Yaw', sql.Float, h.yaw)
        .input('Pitch', sql.Float, h.pitch)
        .input('TargetSceneId', sql.NVarChar, h.targetSceneId)
        .input('Title', sql.NVarChar, h.title)
        .input('Description', sql.NVarChar, h.desc)
        .query(`
          INSERT INTO VirtualTourHotspots (HotspotId, SceneId, Type, Yaw, Pitch, TargetSceneId, Title, Description)
          VALUES (@HotspotId, @SceneId, @Type, @Yaw, @Pitch, @TargetSceneId, @Title, @Description)
        `);
    }

    console.log('Seeding completed successfully!');
  } else {
    console.log('Virtual Tour already exists in database.');
  }

  process.exit(0);
}

run().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
});
