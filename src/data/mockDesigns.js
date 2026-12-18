export const mockDesigns = [
  {
    "id": 1,
    "title": "Thiết kế nhà phố 3 tầng",
    "category": "nha-pho",
    "style": "Hiện đại",
    "specs": "5x20m • 3 tầng • 4 PN • 4 WC",
    "description": "Mẫu nhà phố 3 tầng hiện đại, thiết kế tối ưu không gian, ánh sáng tự nhiên và công năng sử dụng. Phù hợp cho gia đình trẻ 3-4 thành viên tại khu vực đô thị.",
    "priceVal": 12000000,
    "price": "12.000.000đ",
    "originalPrice": "15.000.000đ",
    "badge": {
      "text": "BEST SELLER",
      "type": "bestseller"
    },
    "tags": [
      "Bán chạy",
      "Hiện đại"
    ],
    "styleId": "hien-dai",
    "floors": 3,
    "bedrooms": 3,
    "bathrooms": 4,
    "area": 100,
    "frontage": 5,
    "depth": 20,
    "direction": "Đông Nam",
    "rating": 4.9,
    "reviews": 126,
    "views": 2548,
    "architectId": "architect-001",
    "img": "/images/thiet-ke/design-1.jpg",
    "previews": [
      "/images/thiet-ke/preview/modern-024-1.jpg",
      "/images/thiet-ke/preview/modern-024-2.jpg",
      "/images/thiet-ke/preview/modern-024-3.jpg",
      "/images/thiet-ke/preview/modern-024-4.jpg",
      "/images/thiet-ke/preview/modern-024-5.jpg",
      "/images/thiet-ke/preview/modern-024-6.jpg",
      "/images/thiet-ke/preview/modern-024-7.jpg",
      "/images/thiet-ke/preview/modern-024-8.jpg",
      "/images/thiet-ke/preview/modern-024-9.jpg",
      "/images/thiet-ke/preview/modern-024-10.jpg"
    ],
    "floorPlans": [
      {
        "id": "f1",
        "title": "Mặt bằng tầng 1",
        "area": "100m²",
        "img": "/images/thiet-ke/floorplan/modern-024-1.jpg"
      },
      {
        "id": "f2",
        "title": "Mặt bằng tầng 2",
        "area": "100m²",
        "img": "/images/thiet-ke/floorplan/modern-024-2.jpg"
      },
      {
        "id": "f3",
        "title": "Mặt bằng tầng 3",
        "area": "80m²",
        "img": "/images/thiet-ke/floorplan/modern-024-3.jpg"
      }
    ],
    "rooms": [
      {
        "name": "Phòng khách",
        "floor": 1
      },
      {
        "name": "Bếp + Phòng ăn",
        "floor": 1
      },
      {
        "name": "Phòng thờ",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 1",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 2",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 3",
        "floor": 3
      },
      {
        "name": "Sân thượng",
        "floor": 3
      },
      {
        "name": "Gara ô tô",
        "floor": 1
      }
    ],
    "specifications": [
      {
        "label": "Diện tích đất",
        "value": "100 m²"
      },
      {
        "label": "Diện tích xây dựng",
        "value": "80 m²"
      },
      {
        "label": "Tổng diện tích sàn",
        "value": "240 m²"
      },
      {
        "label": "Mặt tiền",
        "value": "5 m"
      },
      {
        "label": "Chiều sâu",
        "value": "20 m"
      },
      {
        "label": "Số tầng",
        "value": "3 tầng"
      },
      {
        "label": "Chiều cao",
        "value": "12.5 m"
      },
      {
        "label": "Hướng chính",
        "value": "Đông Nam"
      },
      {
        "label": "Kết cấu",
        "value": "Bê tông cốt thép"
      },
      {
        "label": "Mái",
        "value": "Mái bằng BTCT"
      }
    ],
    "estimatedCost": {
      "min": 2800000000,
      "max": 3200000000
    },
    "virtualTour": {
      "enabled": true,
      "provider": "ai-generated",
      "startingSceneId": "scene-1",
      "guidedTour": {
        "enabled": true,
        "sceneIds": [
          "scene-1",
          "scene-2",
          "scene-3",
          "scene-4",
          "scene-7"
        ]
      },
      "scenes": [
        {
          "id": "scene-1",
          "name": "Mặt tiền (1)",
          "type": "exterior",
          "floorId": "f1",
          "floorName": "Tầng 1",
          "panoramaUrl": "/images/thiet-ke/preview/modern-024-1.jpg",
          "thumbnail": "/images/thiet-ke/preview/modern-024-1.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 15,
            "y": 85
          },
          "hotspots": [
            {
              "id": "hs-1-to-2",
              "type": "scene",
              "yaw": 0,
              "pitch": -6,
              "targetSceneId": "scene-2",
              "title": "Bước vào phòng khách (2)"
            },
            {
              "id": "hs-1-to-8",
              "type": "scene",
              "yaw": 30,
              "pitch": -6,
              "targetSceneId": "scene-8",
              "title": "Đến sân vườn (8)"
            },
            {
              "id": "hs-1-info",
              "type": "info",
              "yaw": -30,
              "pitch": 10,
              "title": "Kiến trúc mặt tiền",
              "description": "Thiết kế hiện đại với hệ lam nhôm và ban công kính cường lực."
            }
          ]
        },
        {
          "id": "scene-2",
          "name": "Phòng khách (2)",
          "type": "interior",
          "floorId": "f1",
          "floorName": "Tầng 1",
          "panoramaUrl": "/images/thiet-ke/preview/modern-024-2.jpg",
          "thumbnail": "/images/thiet-ke/preview/modern-024-2.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 30,
            "y": 65
          },
          "hotspots": [
            {
              "id": "hs-2-to-3",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-3",
              "title": "Đến phòng bếp (3)"
            },
            {
              "id": "hs-2-to-1",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-1",
              "title": "Quay lại ngoại cảnh (1)"
            },
            {
              "id": "hs-2-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Trần giật cấp & Đèn LED",
              "description": "Trần cao 3.6m với hệ đèn LED âm trần thông minh."
            }
          ]
        },
        {
          "id": "scene-3",
          "name": "Phòng bếp (3)",
          "type": "interior",
          "floorId": "f1",
          "floorName": "Tầng 1",
          "panoramaUrl": "/images/thiet-ke/preview/modern-024-3.jpg",
          "thumbnail": "/images/thiet-ke/preview/modern-024-3.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 65,
            "y": 65
          },
          "hotspots": [
            {
              "id": "hs-3-to-4",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-4",
              "title": "Lên phòng ngủ Master (4)"
            },
            {
              "id": "hs-3-to-2",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-2",
              "title": "Quay lại phòng khách (2)"
            },
            {
              "id": "hs-3-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Đảo bếp & Mặt đá cao cấp",
              "description": "Mặt đá thạch anh nhân tạo chống trầy xước và chịu nhiệt vượt trội."
            }
          ]
        },
        {
          "id": "scene-4",
          "name": "Phòng ngủ Master (4)",
          "type": "interior",
          "floorId": "f2",
          "floorName": "Tầng 2",
          "panoramaUrl": "/images/thiet-ke/preview/modern-024-4.jpg",
          "thumbnail": "/images/thiet-ke/preview/modern-024-4.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 35,
            "y": 35
          },
          "hotspots": [
            {
              "id": "hs-4-to-5",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-5",
              "title": "Sang phòng ngủ 2 (5)"
            },
            {
              "id": "hs-4-to-3",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-3",
              "title": "Quay lại phòng bếp (3)"
            },
            {
              "id": "hs-4-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Kính hộp Low-E cách âm",
              "description": "Cửa sổ kính Low-E 2 lớp cản nhiệt 90% và chống ồn tuyệt đối."
            }
          ]
        },
        {
          "id": "scene-5",
          "name": "Phòng ngủ 2 (5)",
          "type": "interior",
          "floorId": "f2",
          "floorName": "Tầng 2",
          "panoramaUrl": "/images/thiet-ke/preview/modern-024-5.jpg",
          "thumbnail": "/images/thiet-ke/preview/modern-024-5.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 70,
            "y": 35
          },
          "hotspots": [
            {
              "id": "hs-5-to-6",
              "type": "scene",
              "yaw": 16,
              "pitch": -6,
              "targetSceneId": "scene-6",
              "title": "Vào phòng tắm Master (6)"
            },
            {
              "id": "hs-5-to-7",
              "type": "scene",
              "yaw": 32,
              "pitch": -6,
              "targetSceneId": "scene-7",
              "title": "Lên sân thượng (7)"
            },
            {
              "id": "hs-5-to-4",
              "type": "scene",
              "yaw": -20,
              "pitch": -6,
              "targetSceneId": "scene-4",
              "title": "Quay lại phòng ngủ Master (4)"
            }
          ]
        },
        {
          "id": "scene-6",
          "name": "Phòng tắm Master (6)",
          "type": "room",
          "floorId": "f2",
          "floorName": "Tầng 2",
          "panoramaUrl": "/images/thiet-ke/preview/modern-024-6.jpg",
          "thumbnail": "/images/thiet-ke/preview/modern-024-6.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 80,
            "y": 25
          },
          "hotspots": [
            {
              "id": "hs-6-to-5",
              "type": "scene",
              "yaw": 0,
              "pitch": -6,
              "targetSceneId": "scene-5",
              "title": "Quay lại phòng ngủ 2 (5)"
            },
            {
              "id": "hs-6-info",
              "type": "info",
              "yaw": 25,
              "pitch": -10,
              "title": "Thiết bị vệ sinh cao cấp",
              "description": "Phụ kiện nhập khẩu Hafele, kính cường lực 10mm."
            }
          ]
        },
        {
          "id": "scene-7",
          "name": "Sân thượng (7)",
          "type": "exterior",
          "floorId": "f3",
          "floorName": "Tầng 3",
          "panoramaUrl": "/images/thiet-ke/preview/modern-024-7.jpg",
          "thumbnail": "/images/thiet-ke/preview/modern-024-7.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 50,
            "y": 15
          },
          "hotspots": [
            {
              "id": "hs-7-to-8",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-8",
              "title": "Đến sân vườn (8)"
            },
            {
              "id": "hs-7-to-5",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-5",
              "title": "Xuống phòng ngủ 2 (5)"
            },
            {
              "id": "hs-7-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Vườn tiểu cảnh trên cao",
              "description": "Tầm nhìn panorama toàn thành phố thoáng đãng."
            }
          ]
        },
        {
          "id": "scene-8",
          "name": "Sân vườn (8)",
          "type": "exterior",
          "floorId": "f1",
          "floorName": "Tầng 1",
          "panoramaUrl": "/images/thiet-ke/preview/modern-024-8.jpg",
          "thumbnail": "/images/thiet-ke/preview/modern-024-8.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 10,
            "y": 90
          },
          "hotspots": [
            {
              "id": "hs-8-to-9",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-9",
              "title": "Vào phòng làm việc (9)"
            },
            {
              "id": "hs-8-to-7",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-7",
              "title": "Quay lại sân thượng (7)"
            }
          ]
        },
        {
          "id": "scene-9",
          "name": "Phòng làm việc (9)",
          "type": "interior",
          "floorId": "f2",
          "floorName": "Tầng 2",
          "panoramaUrl": "/images/thiet-ke/preview/modern-024-9.jpg",
          "thumbnail": "/images/thiet-ke/preview/modern-024-9.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 45,
            "y": 40
          },
          "hotspots": [
            {
              "id": "hs-9-to-10",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-10",
              "title": "Sang phòng Gym (10)"
            },
            {
              "id": "hs-9-to-8",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-8",
              "title": "Quay lại sân vườn (8)"
            },
            {
              "id": "hs-9-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Không gian làm việc yên tĩnh",
              "description": "Thiết kế bàn làm việc gỗ tự nhiên, đón ánh sáng tự nhiên từ ban công thoáng đãng."
            }
          ]
        },
        {
          "id": "scene-10",
          "name": "Phòng Gym (10)",
          "type": "interior",
          "floorId": "f3",
          "floorName": "Tầng 3",
          "panoramaUrl": "/images/thiet-ke/preview/modern-024-10.jpg",
          "thumbnail": "/images/thiet-ke/preview/modern-024-10.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 55,
            "y": 20
          },
          "hotspots": [
            {
              "id": "hs-10-to-1",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-1",
              "title": "Ra ngoại cảnh mặt tiền (1)"
            },
            {
              "id": "hs-10-to-9",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-9",
              "title": "Quay lại phòng làm việc (9)"
            },
            {
              "id": "hs-10-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Khu tập luyện thể thao",
              "description": "Đầy đủ thiết bị máy chạy bộ, giàn tạ cao cấp và sàn chuyên dụng chống va đập."
            }
          ]
        }
      ]
    }
  },
  {
    "id": 2,
    "title": "Biệt thự tân cổ điển",
    "category": "biet-thu",
    "style": "Tân cổ điển",
    "specs": "5x18m • 2 tầng • 3 PN • 3 WC",
    "description": "Thiết kế biệt thự tân cổ điển tráng lệ, giao thoa tinh tế giữa kiến trúc châu Âu cổ điển và nét hiện đại sang trọng.",
    "priceVal": 45000000,
    "price": "45.000.000đ",
    "originalPrice": "58.000.000đ",
    "badge": null,
    "tags": [
      "Bán chạy",
      "Tân cổ điển"
    ],
    "styleId": "tan-co-dien",
    "floors": 2,
    "bedrooms": 3,
    "bathrooms": 3,
    "area": 90,
    "frontage": 5,
    "depth": 18,
    "rating": 4.8,
    "reviews": 93,
    "views": 1892,
    "architectId": "architect-002",
    "img": "/images/thiet-ke/design-2.jpg",
    "previews": [
      "/images/thiet-ke/design-2.jpg"
    ],
    "floorPlans": [
      {
        "id": "f1",
        "title": "Mặt bằng tầng 1",
        "area": "90m²",
        "img": "/images/thiet-ke/floorplan/minimal-017-1.jpg"
      },
      {
        "id": "f2",
        "title": "Mặt bằng tầng 2",
        "area": "90m²",
        "img": "/images/thiet-ke/floorplan/minimal-017-2.jpg"
      }
    ],
    "rooms": [
      {
        "name": "Phòng khách",
        "floor": 1
      },
      {
        "name": "Bếp",
        "floor": 1
      },
      {
        "name": "Phòng ngủ 1",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 2",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 3",
        "floor": 2
      }
    ],
    "estimatedCost": {
      "min": 2200000000,
      "max": 2600000000
    },
    "virtualTour": {
      "enabled": false,
      "scenes": []
    }
  },
  {
    "id": 3,
    "title": "Thiết kế nhà phố Japandi",
    "category": "nha-pho",
    "style": "Japandi",
    "specs": "6x15m • 2 tầng • 4 PN • 3 WC",
    "description": "Phong cách Japandi kết hợp sự tinh tế của Nhật Bản và sự ấm áp Bắc Âu.",
    "priceVal": 18000000,
    "price": "18.000.000đ",
    "originalPrice": "22.000.000đ",
    "badge": {
      "text": "HOT",
      "type": "hot"
    },
    "tags": [
      "HOT",
      "Japandi"
    ],
    "styleId": "japandi",
    "floors": 2,
    "bedrooms": 4,
    "bathrooms": 3,
    "area": 90,
    "frontage": 6,
    "depth": 15,
    "rating": 4.9,
    "reviews": 76,
    "views": 1540,
    "architectId": "architect-003",
    "img": "/images/thiet-ke/design-3.jpg",
    "previews": [
      "/images/thiet-ke/preview/japandi-031-1.jpg",
      "/images/thiet-ke/preview/japandi-031-2.jpg",
      "/images/thiet-ke/preview/japandi-031-3.jpg",
      "/images/thiet-ke/preview/japandi-031-4.jpg",
      "/images/thiet-ke/preview/japandi-031-5.jpg",
      "/images/thiet-ke/preview/japandi-031-6.jpg",
      "/images/thiet-ke/preview/japandi-031-7.jpg",
      "/images/thiet-ke/preview/japandi-031-8.jpg",
      "/images/thiet-ke/preview/japandi-031-9.jpg",
      "/images/thiet-ke/preview/japandi-031-10.jpg"
    ],
    "floorPlans": [
      {
        "id": "f1",
        "title": "Mặt bằng tầng 1",
        "area": "90m²",
        "img": "/images/thiet-ke/floorplan/japandi-031-1.jpg"
      },
      {
        "id": "f2",
        "title": "Mặt bằng tầng 2",
        "area": "90m²",
        "img": "/images/thiet-ke/floorplan/japandi-031-2.jpg"
      }
    ],
    "rooms": [
      {
        "name": "Phòng khách",
        "floor": 1
      },
      {
        "name": "Bếp + Ăn",
        "floor": 1
      },
      {
        "name": "Phòng ngủ 1",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 2",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 3",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 4",
        "floor": 2
      }
    ],
    "estimatedCost": {
      "min": 2500000000,
      "max": 3000000000
    },
    "virtualTour": {
      "enabled": true,
      "provider": "ai-generated",
      "startingSceneId": "scene-1",
      "guidedTour": {
        "enabled": true,
        "sceneIds": [
          "scene-1",
          "scene-2",
          "scene-3",
          "scene-4",
          "scene-7"
        ]
      },
      "scenes": [
        {
          "id": "scene-1",
          "name": "Mặt tiền (1)",
          "type": "exterior",
          "floorId": "f1",
          "floorName": "Tầng 1",
          "panoramaUrl": "/images/thiet-ke/preview/japandi-031-1.jpg",
          "thumbnail": "/images/thiet-ke/preview/japandi-031-1.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 15,
            "y": 85
          },
          "hotspots": [
            {
              "id": "hs-1-to-2",
              "type": "scene",
              "yaw": 0,
              "pitch": -6,
              "targetSceneId": "scene-2",
              "title": "Bước vào phòng khách (2)"
            },
            {
              "id": "hs-1-to-8",
              "type": "scene",
              "yaw": 30,
              "pitch": -6,
              "targetSceneId": "scene-8",
              "title": "Đến sân vườn (8)"
            },
            {
              "id": "hs-1-info",
              "type": "info",
              "yaw": -30,
              "pitch": 10,
              "title": "Kiến trúc mặt tiền",
              "description": "Thiết kế hiện đại với hệ lam nhôm và ban công kính cường lực."
            }
          ]
        },
        {
          "id": "scene-2",
          "name": "Phòng khách (2)",
          "type": "interior",
          "floorId": "f1",
          "floorName": "Tầng 1",
          "panoramaUrl": "/images/thiet-ke/preview/japandi-031-2.jpg",
          "thumbnail": "/images/thiet-ke/preview/japandi-031-2.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 30,
            "y": 65
          },
          "hotspots": [
            {
              "id": "hs-2-to-3",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-3",
              "title": "Đến phòng bếp (3)"
            },
            {
              "id": "hs-2-to-1",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-1",
              "title": "Quay lại ngoại cảnh (1)"
            },
            {
              "id": "hs-2-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Trần giật cấp & Đèn LED",
              "description": "Trần cao 3.6m với hệ đèn LED âm trần thông minh."
            }
          ]
        },
        {
          "id": "scene-3",
          "name": "Phòng bếp (3)",
          "type": "interior",
          "floorId": "f1",
          "floorName": "Tầng 1",
          "panoramaUrl": "/images/thiet-ke/preview/japandi-031-3.jpg",
          "thumbnail": "/images/thiet-ke/preview/japandi-031-3.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 65,
            "y": 65
          },
          "hotspots": [
            {
              "id": "hs-3-to-4",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-4",
              "title": "Lên phòng ngủ Master (4)"
            },
            {
              "id": "hs-3-to-2",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-2",
              "title": "Quay lại phòng khách (2)"
            },
            {
              "id": "hs-3-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Đảo bếp & Mặt đá cao cấp",
              "description": "Mặt đá thạch anh nhân tạo chống trầy xước và chịu nhiệt vượt trội."
            }
          ]
        },
        {
          "id": "scene-4",
          "name": "Phòng ngủ Master (4)",
          "type": "interior",
          "floorId": "f2",
          "floorName": "Tầng 2",
          "panoramaUrl": "/images/thiet-ke/preview/japandi-031-4.jpg",
          "thumbnail": "/images/thiet-ke/preview/japandi-031-4.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 35,
            "y": 35
          },
          "hotspots": [
            {
              "id": "hs-4-to-5",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-5",
              "title": "Sang phòng ngủ 2 (5)"
            },
            {
              "id": "hs-4-to-3",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-3",
              "title": "Quay lại phòng bếp (3)"
            },
            {
              "id": "hs-4-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Kính hộp Low-E cách âm",
              "description": "Cửa sổ kính Low-E 2 lớp cản nhiệt 90% và chống ồn tuyệt đối."
            }
          ]
        },
        {
          "id": "scene-5",
          "name": "Phòng ngủ 2 (5)",
          "type": "interior",
          "floorId": "f2",
          "floorName": "Tầng 2",
          "panoramaUrl": "/images/thiet-ke/preview/japandi-031-5.jpg",
          "thumbnail": "/images/thiet-ke/preview/japandi-031-5.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 70,
            "y": 35
          },
          "hotspots": [
            {
              "id": "hs-5-to-6",
              "type": "scene",
              "yaw": 16,
              "pitch": -6,
              "targetSceneId": "scene-6",
              "title": "Vào phòng tắm Master (6)"
            },
            {
              "id": "hs-5-to-7",
              "type": "scene",
              "yaw": 32,
              "pitch": -6,
              "targetSceneId": "scene-7",
              "title": "Lên sân thượng (7)"
            },
            {
              "id": "hs-5-to-4",
              "type": "scene",
              "yaw": -20,
              "pitch": -6,
              "targetSceneId": "scene-4",
              "title": "Quay lại phòng ngủ Master (4)"
            }
          ]
        },
        {
          "id": "scene-6",
          "name": "Phòng tắm Master (6)",
          "type": "room",
          "floorId": "f2",
          "floorName": "Tầng 2",
          "panoramaUrl": "/images/thiet-ke/preview/japandi-031-6.jpg",
          "thumbnail": "/images/thiet-ke/preview/japandi-031-6.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 80,
            "y": 25
          },
          "hotspots": [
            {
              "id": "hs-6-to-5",
              "type": "scene",
              "yaw": 0,
              "pitch": -6,
              "targetSceneId": "scene-5",
              "title": "Quay lại phòng ngủ 2 (5)"
            },
            {
              "id": "hs-6-info",
              "type": "info",
              "yaw": 25,
              "pitch": -10,
              "title": "Thiết bị vệ sinh cao cấp",
              "description": "Phụ kiện nhập khẩu Hafele, kính cường lực 10mm."
            }
          ]
        },
        {
          "id": "scene-7",
          "name": "Sân thượng (7)",
          "type": "exterior",
          "floorId": "f3",
          "floorName": "Tầng 3",
          "panoramaUrl": "/images/thiet-ke/preview/japandi-031-7.jpg",
          "thumbnail": "/images/thiet-ke/preview/japandi-031-7.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 50,
            "y": 15
          },
          "hotspots": [
            {
              "id": "hs-7-to-8",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-8",
              "title": "Đến sân vườn (8)"
            },
            {
              "id": "hs-7-to-5",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-5",
              "title": "Xuống phòng ngủ 2 (5)"
            },
            {
              "id": "hs-7-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Vườn tiểu cảnh trên cao",
              "description": "Tầm nhìn panorama toàn thành phố thoáng đãng."
            }
          ]
        },
        {
          "id": "scene-8",
          "name": "Sân vườn (8)",
          "type": "exterior",
          "floorId": "f1",
          "floorName": "Tầng 1",
          "panoramaUrl": "/images/thiet-ke/preview/japandi-031-8.jpg",
          "thumbnail": "/images/thiet-ke/preview/japandi-031-8.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 10,
            "y": 90
          },
          "hotspots": [
            {
              "id": "hs-8-to-9",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-9",
              "title": "Vào phòng làm việc (9)"
            },
            {
              "id": "hs-8-to-7",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-7",
              "title": "Quay lại sân thượng (7)"
            }
          ]
        },
        {
          "id": "scene-9",
          "name": "Phòng làm việc (9)",
          "type": "interior",
          "floorId": "f2",
          "floorName": "Tầng 2",
          "panoramaUrl": "/images/thiet-ke/preview/japandi-031-9.jpg",
          "thumbnail": "/images/thiet-ke/preview/japandi-031-9.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 45,
            "y": 40
          },
          "hotspots": [
            {
              "id": "hs-9-to-10",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-10",
              "title": "Sang phòng Gym (10)"
            },
            {
              "id": "hs-9-to-8",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-8",
              "title": "Quay lại sân vườn (8)"
            },
            {
              "id": "hs-9-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Không gian làm việc yên tĩnh",
              "description": "Thiết kế bàn làm việc gỗ tự nhiên, đón ánh sáng tự nhiên từ ban công thoáng đãng."
            }
          ]
        },
        {
          "id": "scene-10",
          "name": "Phòng Gym (10)",
          "type": "interior",
          "floorId": "f3",
          "floorName": "Tầng 3",
          "panoramaUrl": "/images/thiet-ke/preview/japandi-031-10.jpg",
          "thumbnail": "/images/thiet-ke/preview/japandi-031-10.jpg",
          "initialView": {
            "yaw": 0,
            "pitch": 0,
            "fov": 75
          },
          "mapCoords": {
            "x": 55,
            "y": 20
          },
          "hotspots": [
            {
              "id": "hs-10-to-1",
              "type": "scene",
              "yaw": 18,
              "pitch": -6,
              "targetSceneId": "scene-1",
              "title": "Ra ngoại cảnh mặt tiền (1)"
            },
            {
              "id": "hs-10-to-9",
              "type": "scene",
              "yaw": -18,
              "pitch": -6,
              "targetSceneId": "scene-9",
              "title": "Quay lại phòng làm việc (9)"
            },
            {
              "id": "hs-10-info",
              "type": "info",
              "yaw": 0,
              "pitch": 18,
              "title": "Khu tập luyện thể thao",
              "description": "Đầy đủ thiết bị máy chạy bộ, giàn tạ cao cấp và sàn chuyên dụng chống va đập."
            }
          ]
        }
      ]
    }
  },
  {
    "id": 4,
    "title": "Biệt thự Indochine Đông Dương",
    "category": "biet-thu",
    "style": "Indochine",
    "specs": "10x20m • 3 tầng • 5 PN • 6 WC",
    "description": "Biệt thự Indochine sang trọng, kết hợp nét đẹp Đông Dương với tiện nghi hiện đại.",
    "priceVal": 38000000,
    "price": "38.000.000đ",
    "originalPrice": "48.000.000đ",
    "badge": {
      "text": "VIP",
      "type": "vip"
    },
    "tags": [
      "Sang trọng",
      "Indochine"
    ],
    "styleId": "indochine",
    "floors": 3,
    "bedrooms": 5,
    "bathrooms": 6,
    "area": 200,
    "frontage": 10,
    "depth": 20,
    "rating": 4.9,
    "reviews": 42,
    "views": 980,
    "architectId": "architect-001",
    "img": "/images/thiet-ke/design-4.jpg",
    "previews": [
      "/images/thiet-ke/design-4.jpg"
    ],
    "floorPlans": [
      {
        "id": "f1",
        "title": "Mặt bằng tầng 1",
        "area": "200m²",
        "img": "/images/thiet-ke/floorplan/modern-024-1.jpg"
      },
      {
        "id": "f2",
        "title": "Mặt bằng tầng 2",
        "area": "200m²",
        "img": "/images/thiet-ke/floorplan/modern-024-2.jpg"
      },
      {
        "id": "f3",
        "title": "Mặt bằng tầng 3",
        "area": "180m²",
        "img": "/images/thiet-ke/floorplan/modern-024-3.jpg"
      }
    ],
    "rooms": [
      {
        "name": "Phòng khách",
        "floor": 1
      },
      {
        "name": "Bếp + Phòng ăn",
        "floor": 1
      },
      {
        "name": "Phòng ngủ Master",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 2",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 3",
        "floor": 2
      },
      {
        "name": "Phòng ngủ 4",
        "floor": 3
      },
      {
        "name": "Phòng ngủ 5",
        "floor": 3
      },
      {
        "name": "Sân thượng",
        "floor": 3
      }
    ],
    "estimatedCost": {
      "min": 8000000000,
      "max": 10000000000
    },
    "virtualTour": {
      "enabled": false,
      "scenes": []
    }
  },
  {
    "id": 5,
    "title": "Nhà vườn nhiệt đới Tropical Garden",
    "category": "nha-vuon",
    "style": "Nhiệt đới",
    "specs": "6x20m • 2 tầng • 3 PN • 4 WC",
    "description": "Nhà phố nhiệt đới với nhiều cây xanh, hồ nước và không gian sống gần gũi thiên nhiên.",
    "priceVal": 22000000,
    "price": "22.000.000đ",
    "originalPrice": "28.000.000đ",
    "badge": {
      "text": "BEST SELLER",
      "type": "bestseller"
    },
    "tags": [
      "Nhiệt đới",
      "Nhiều cây xanh"
    ],
    "styleId": "nhiet-doi",
    "floors": 2,
    "bedrooms": 3,
    "bathrooms": 4,
    "area": 120,
    "frontage": 6,
    "depth": 20,
    "rating": 4.8,
    "reviews": 215,
    "views": 3200,
    "architectId": "architect-002",
    "img": "/images/thiet-ke/design-5.jpg",
    "previews": [
      "/images/thiet-ke/design-5.jpg"
    ],
    "floorPlans": [],
    "rooms": [],
    "estimatedCost": {
      "min": 3500000000,
      "max": 4200000000
    },
    "virtualTour": {
      "enabled": false,
      "scenes": []
    }
  },
  {
    "id": 6,
    "title": "Căn hộ tương lai Cyberpunk",
    "category": "chung-cu",
    "style": "Cyberpunk",
    "specs": "85m² • 2 PN • 2 WC",
    "description": "Thiết kế căn hộ phong cách tương lai, đèn LED RGB và vật liệu công nghiệp.",
    "priceVal": 15000000,
    "price": "15.000.000đ",
    "originalPrice": "19.000.000đ",
    "badge": {
      "text": "TREND",
      "type": "trend"
    },
    "tags": [
      "Cyberpunk",
      "Tương lai"
    ],
    "styleId": "cyberpunk",
    "floors": 1,
    "bedrooms": 2,
    "bathrooms": 2,
    "area": 85,
    "rating": 4.7,
    "reviews": 84,
    "views": 1120,
    "img": "/images/thiet-ke/design-6.jpg",
    "previews": [
      "/images/thiet-ke/design-6.jpg"
    ],
    "floorPlans": [],
    "rooms": [],
    "virtualTour": {
      "enabled": false,
      "scenes": []
    }
  },
  {
    "id": 7,
    "title": "Biệt thự cổ điển kiểu Pháp",
    "category": "biet-thu",
    "style": "Cổ điển Pháp",
    "specs": "12x25m • 3 tầng • 6 PN • 7 WC",
    "description": "Biệt thự cổ điển phong cách Pháp, mái mansard, cột Roman và chi tiết phào chỉ tinh xảo.",
    "priceVal": 65000000,
    "price": "65.000.000đ",
    "originalPrice": "80.000.000đ",
    "badge": {
      "text": "LUXURY",
      "type": "luxury"
    },
    "tags": [
      "Cổ điển",
      "Pháp"
    ],
    "styleId": "co-dien",
    "floors": 3,
    "bedrooms": 6,
    "bathrooms": 7,
    "area": 300,
    "frontage": 12,
    "depth": 25,
    "rating": 4.9,
    "reviews": 56,
    "views": 870,
    "architectId": "architect-003",
    "img": "/images/thiet-ke/design-7.jpg",
    "previews": [
      "/images/thiet-ke/design-7.jpg"
    ],
    "floorPlans": [],
    "rooms": [],
    "estimatedCost": {
      "min": 15000000000,
      "max": 18000000000
    },
    "virtualTour": {
      "enabled": false,
      "scenes": []
    }
  },
  {
    "id": 8,
    "title": "Thiết kế nhà phố Wabi Sabi",
    "category": "nha-pho",
    "style": "Wabi Sabi",
    "specs": "5x15m • 4 tầng • 4 PN • 5 WC",
    "description": "Nhà phố Wabi Sabi, tôn vinh vẻ đẹp tự nhiên, mộc mạc và yên bình.",
    "priceVal": 25000000,
    "price": "25.000.000đ",
    "originalPrice": "30.000.000đ",
    "badge": {
      "text": "YÊU THÍCH",
      "type": "favorite"
    },
    "tags": [
      "Wabi Sabi",
      "Yên bình"
    ],
    "styleId": "wabi-sabi",
    "floors": 4,
    "bedrooms": 4,
    "bathrooms": 5,
    "area": 75,
    "frontage": 5,
    "depth": 15,
    "rating": 4.8,
    "reviews": 102,
    "views": 1650,
    "architectId": "architect-001",
    "img": "/images/thiet-ke/design-8.jpg",
    "previews": [
      "/images/thiet-ke/design-8.jpg"
    ],
    "floorPlans": [],
    "rooms": [],
    "estimatedCost": {
      "min": 3000000000,
      "max": 3600000000
    },
    "virtualTour": {
      "enabled": false,
      "scenes": []
    }
  }
];
