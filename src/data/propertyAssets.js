export const photoLabels = [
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

export const getHouseNumber = (property, index = 0) => {
  if (!property) return 1;
  const imgStr = property.img || property.image || '';
  const match = imgStr.match(/nha-(\d+)/);
  if (match) {
    return parseInt(match[1], 10);
  }
  const houseNumMap = { 6: 1, 5: 2, 2: 3, 1: 4 };
  if (property.id && houseNumMap[property.id]) {
    return houseNumMap[property.id];
  }
  const idNum = parseInt(property.id) || (index + 1) || 1;
  return (((idNum - 1) % 4) + 1);
};

export const buildPropertyVirtualTour = (property, index = 0) => {
  const houseNum = getHouseNumber(property, index);
  const fallbackCover = property?.img || property?.image || `/images/muanha/nha-${houseNum}.jpg`;

  const previewList = (property?.previews && property.previews.length >= 10)
    ? property.previews
    : Array.from({ length: 10 }, (_, i) => `/images/muanha/preview/nha-${houseNum}.${i + 1}.png`);

  const scenes = [
    {
      id: 'scene-1',
      name: `${photoLabels[0]} (1)`,
      type: 'exterior',
      floorId: 'f1',
      floorName: 'Tầng 1 (Ngoại cảnh)',
      panoramaUrl: previewList[0],
      thumbnail: previewList[0],
      fallbackUrl: fallbackCover,
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 15, y: 85 },
      hotspots: [
        { id: 'hs-1-to-2', type: 'scene', yaw: 0, pitch: -6, targetSceneId: 'scene-2', title: 'Bước vào phòng khách (2)' },
        { id: 'hs-1-to-8', type: 'scene', yaw: 35, pitch: -6, targetSceneId: 'scene-8', title: 'Đến sân vườn tiểu cảnh (8)' },
        { id: 'hs-1-info', type: 'info', yaw: -25, pitch: 10, title: 'Kiến trúc mặt tiền', description: 'Mặt tiền thiết kế hiện đại sang trọng, đón trọn ánh sáng tự nhiên với hệ lam nhôm và kính Low-E.' }
      ]
    },
    {
      id: 'scene-2',
      name: `${photoLabels[1]} (2)`,
      type: 'interior',
      floorId: 'f1',
      floorName: 'Tầng 1',
      panoramaUrl: previewList[1],
      thumbnail: previewList[1],
      fallbackUrl: fallbackCover,
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 30, y: 65 },
      hotspots: [
        { id: 'hs-2-to-3', type: 'scene', yaw: 20, pitch: -6, targetSceneId: 'scene-3', title: 'Đến khu vực bếp & bàn ăn (3)' },
        { id: 'hs-2-to-1', type: 'scene', yaw: -180, pitch: -6, targetSceneId: 'scene-1', title: 'Quay lại mặt tiền (1)' },
        { id: 'hs-2-to-10', type: 'scene', yaw: 65, pitch: -6, targetSceneId: 'scene-10', title: 'Đến phòng đọc sách (10)' },
        { id: 'hs-2-info', type: 'info', yaw: 30, pitch: 8, title: 'Nội thất phòng khách', description: 'Trang bị sofa da cao cấp nhập khẩu, hệ thống đèn trần Philips Hue thông minh và sàn gỗ tự nhiên.' }
      ]
    },
    {
      id: 'scene-3',
      name: `${photoLabels[2]} (3)`,
      type: 'interior',
      floorId: 'f1',
      floorName: 'Tầng 1',
      panoramaUrl: previewList[2],
      thumbnail: previewList[2],
      fallbackUrl: fallbackCover,
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 65, y: 65 },
      hotspots: [
        { id: 'hs-3-to-4', type: 'scene', yaw: 25, pitch: -6, targetSceneId: 'scene-4', title: 'Lên phòng ngủ Master tầng 2 (4)' },
        { id: 'hs-3-to-2', type: 'scene', yaw: -160, pitch: -6, targetSceneId: 'scene-2', title: 'Quay lại phòng khách (2)' },
        { id: 'hs-3-to-8', type: 'scene', yaw: 90, pitch: -6, targetSceneId: 'scene-8', title: 'Lối ra sân vườn bên hông (8)' },
        { id: 'hs-3-info', type: 'info', yaw: 10, pitch: -5, title: 'Bếp & Thiết bị Bosch', description: 'Mặt đá thạch anh chống xước Caesarstone cùng bộ thiết bị bếp thông minh Bosch cao cấp.' }
      ]
    },
    {
      id: 'scene-4',
      name: `${photoLabels[3]} (4)`,
      type: 'interior',
      floorId: 'f2',
      floorName: 'Tầng 2',
      panoramaUrl: previewList[3],
      thumbnail: previewList[3],
      fallbackUrl: fallbackCover,
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 35, y: 35 },
      hotspots: [
        { id: 'hs-4-to-5', type: 'scene', yaw: 20, pitch: -6, targetSceneId: 'scene-5', title: 'Sang phòng ngủ 2 (5)' },
        { id: 'hs-4-to-6', type: 'scene', yaw: 55, pitch: -6, targetSceneId: 'scene-6', title: 'Vào phòng tắm Master (6)' },
        { id: 'hs-4-to-3', type: 'scene', yaw: -170, pitch: -6, targetSceneId: 'scene-3', title: 'Xuống phòng bếp tầng 1 (3)' },
        { id: 'hs-4-info', type: 'info', yaw: 35, pitch: 5, title: 'Phòng ngủ Master rộng rãi', description: 'Không gian ấm cúng, sàn gỗ sồi cách âm tuyệt đối với giường King Size và view thoáng.' }
      ]
    },
    {
      id: 'scene-5',
      name: `${photoLabels[4]} (5)`,
      type: 'interior',
      floorId: 'f2',
      floorName: 'Tầng 2',
      panoramaUrl: previewList[4],
      thumbnail: previewList[4],
      fallbackUrl: fallbackCover,
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 70, y: 35 },
      hotspots: [
        { id: 'hs-5-to-7', type: 'scene', yaw: 30, pitch: -6, targetSceneId: 'scene-7', title: 'Lên sân thượng thư giãn (7)' },
        { id: 'hs-5-to-9', type: 'scene', yaw: 75, pitch: -6, targetSceneId: 'scene-9', title: 'Bước ra ban công (9)' },
        { id: 'hs-5-to-4', type: 'scene', yaw: -160, pitch: -6, targetSceneId: 'scene-4', title: 'Về lại phòng ngủ Master (4)' }
      ]
    },
    {
      id: 'scene-6',
      name: `${photoLabels[5]} (6)`,
      type: 'room',
      floorId: 'f2',
      floorName: 'Tầng 2',
      panoramaUrl: previewList[5],
      thumbnail: previewList[5],
      fallbackUrl: fallbackCover,
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 45, y: 25 },
      hotspots: [
        { id: 'hs-6-to-4', type: 'scene', yaw: -180, pitch: -6, targetSceneId: 'scene-4', title: 'Quay lại phòng ngủ Master (4)' },
        { id: 'hs-6-info', type: 'info', yaw: 20, pitch: -8, title: 'Thiết bị vệ sinh Kohler', description: 'Bồn tắm massage nhập khẩu, sen cây nhiệt độ tự động và kính cường lực chống bám bẩn.' }
      ]
    },
    {
      id: 'scene-7',
      name: `${photoLabels[6]} (7)`,
      type: 'exterior',
      floorId: 'f3',
      floorName: 'Tầng 3 / Sân thượng',
      panoramaUrl: previewList[6],
      thumbnail: previewList[6],
      fallbackUrl: fallbackCover,
      initialView: { yaw: 0, pitch: 10, fov: 75 },
      mapCoords: { x: 50, y: 15 },
      hotspots: [
        { id: 'hs-7-to-5', type: 'scene', yaw: -170, pitch: -6, targetSceneId: 'scene-5', title: 'Xuống phòng ngủ tầng 2 (5)' },
        { id: 'hs-7-to-8', type: 'scene', yaw: 30, pitch: -10, targetSceneId: 'scene-8', title: 'Nhìn xuống sân vườn (8)' }
      ]
    },
    {
      id: 'scene-8',
      name: `${photoLabels[7]} (8)`,
      type: 'exterior',
      floorId: 'f1',
      floorName: 'Tầng 1 (Sân vườn)',
      panoramaUrl: previewList[7],
      thumbnail: previewList[7],
      fallbackUrl: fallbackCover,
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 80, y: 85 },
      hotspots: [
        { id: 'hs-8-to-1', type: 'scene', yaw: -40, pitch: -6, targetSceneId: 'scene-1', title: 'Quay lại mặt tiền chính (1)' },
        { id: 'hs-8-to-2', type: 'scene', yaw: 15, pitch: -6, targetSceneId: 'scene-2', title: 'Vào sảnh phòng khách (2)' }
      ]
    },
    {
      id: 'scene-9',
      name: `${photoLabels[8]} (9)`,
      type: 'exterior',
      floorId: 'f2',
      floorName: 'Tầng 2 (Ban công)',
      panoramaUrl: previewList[8],
      thumbnail: previewList[8],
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
      panoramaUrl: previewList[9],
      thumbnail: previewList[9],
      fallbackUrl: fallbackCover,
      initialView: { yaw: 0, pitch: 0, fov: 75 },
      mapCoords: { x: 20, y: 55 },
      hotspots: [
        { id: 'hs-10-to-2', type: 'scene', yaw: -180, pitch: -6, targetSceneId: 'scene-2', title: 'Về lại phòng khách (2)' }
      ]
    }
  ];

  return {
    enabled: true,
    provider: 'real-360',
    title: property?.title || `Nhà phố hiện đại (Mã số ${houseNum})`,
    startingSceneId: 'scene-1',
    floorPlanUrl: property?.floorPlanUrl || '/images/muanha/map-bg.jpg',
    totalFloors: property?.floors || 3,
    scenes
  };
};

export const normalizePropertyAssets = (property, index = 0) => {
  if (!property) return property;
  const houseNum = getHouseNumber(property, index);
  const image = property.img || property.image || `/images/muanha/nha-${houseNum}.jpg`;

  const previews = (property.previews && property.previews.length >= 10)
    ? property.previews
    : Array.from({ length: 10 }, (_, i) => `/images/muanha/preview/nha-${houseNum}.${i + 1}.png`);

  const virtualTour = buildPropertyVirtualTour(property, index);

  return {
    ...property,
    image,
    img: image,
    previews,
    images: [image, ...previews],
    virtualTour
  };
};
