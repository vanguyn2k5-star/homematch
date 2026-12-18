// Pricing Configuration Profile
export const constructionPricingProfiles = {
  source: 'HomeMatch Internal Data',
  updatedAt: '2026-05-01',
  region: 'HCM',
  assumptions: [
    'Giá chưa bao gồm VAT',
    'Diện tích xây dựng tính 100% diện tích đất',
    'Chi phí móng/mái tính theo hệ số chuẩn'
  ],
  baseRates: {
    townhouse: 3500000, // Phần thô cơ bản
    villa: 4000000,
    level4: 3000000
  },
  finishingRates: {
    basic: 2000000,
    standard: 2500000,
    premium: 3500000,
    luxury: 5000000
  },
  coefficients: {
    foundation: {
      don: 0.3,
      bang: 0.5,
      coc: 0.4,
      be: 1.0
    },
    roof: {
      ton: 0.3,
      bang: 0.5,
      ngoisat: 0.7,
      ngoibtct: 1.0
    }
  },
  breakdownRatios: {
    tho: {
      mong: 0.2, // relative to foundation area
      khung: 0.7, // relative to floor area
      tuong: 0.2,
      mai: 0.8, // relative to roof area
      dien: 0.1
    },
    hoanthien: {
      oplat: 0.3,
      son: 0.15,
      tranthachcao: 0.15,
      cua: 0.2,
      tbvs: 0.1,
      thietbidien: 0.1
    }
  },
  fixedCosts: {
    thietbi: [
      { name: 'Thiết bị điện lạnh', price: 120000000 },
      { name: 'Thiết bị bếp', price: 60000000 },
      { name: 'Thiết bị khác', price: 40000000 }
    ],
    khac: [
      { name: 'Giấy phép xây dựng', price: 15000000 },
      { name: 'Thiết kế kiến trúc', price: 45000000 },
      { name: 'Giám sát thi công', price: 35000000 },
      { name: 'Dự phòng', price: 29000000 }
    ]
  }
};

export const calculateEstimate = (data) => {
  const { width, depth, floors, foundation, roof, package: pkg, projectType } = data;
  const profiles = constructionPricingProfiles;
  
  // Rates
  const baseRate = profiles.baseRates[projectType] || profiles.baseRates.townhouse;
  const finishingRate = profiles.finishingRates[pkg] || profiles.finishingRates.standard;

  // Areas
  const buildArea = width * depth;
  const totalFloorArea = buildArea * floors;
  
  const foundPct = profiles.coefficients.foundation[foundation] || 0.4;
  const foundationArea = buildArea * foundPct;

  const roofPct = profiles.coefficients.roof[roof] || 0.5;
  const roofArea = buildArea * roofPct;
  
  // 1. Phần thô
  const mong = foundationArea * baseRate;
  const khung = totalFloorArea * (baseRate * profiles.breakdownRatios.tho.khung);
  const tuong = totalFloorArea * (baseRate * profiles.breakdownRatios.tho.tuong);
  const mai = roofArea * (baseRate * profiles.breakdownRatios.tho.mai);
  const dien = totalFloorArea * (baseRate * profiles.breakdownRatios.tho.dien);
  const totalTho = mong + khung + tuong + mai + dien;

  // 2. Hoàn thiện
  const oplat = totalFloorArea * (finishingRate * profiles.breakdownRatios.hoanthien.oplat);
  const son = totalFloorArea * (finishingRate * profiles.breakdownRatios.hoanthien.son);
  const tran = totalFloorArea * (finishingRate * profiles.breakdownRatios.hoanthien.tranthachcao);
  const cua = totalFloorArea * (finishingRate * profiles.breakdownRatios.hoanthien.cua);
  const tbvs = totalFloorArea * (finishingRate * profiles.breakdownRatios.hoanthien.tbvs);
  const tbdien = totalFloorArea * (finishingRate * profiles.breakdownRatios.hoanthien.thietbidien);
  const totalHoanThien = oplat + son + tran + cua + tbvs + tbdien;

  // 3 & 4
  const thietbiItems = profiles.fixedCosts.thietbi.map(i => ({ ...i, sum: i.price, area: '1 gói' }));
  const totalThietbi = thietbiItems.reduce((acc, i) => acc + i.sum, 0);

  const khacItems = profiles.fixedCosts.khac.map(i => ({ ...i, sum: i.price, area: '1 gói' }));
  const totalKhac = khacItems.reduce((acc, i) => acc + i.sum, 0);

  const totalCost = totalTho + totalHoanThien + totalThietbi + totalKhac;

  return {
    totalCost,
    totalFloorArea,
    buildArea,
    breakdown: [
      {
        id: 1, title: '1. Phần thô', total: totalTho, pct: ((totalTho/totalCost)*100).toFixed(1) + '%',
        items: [
          { name: 'Móng', area: `${foundationArea}m²`, price: baseRate, sum: mong },
          { name: 'Khung, cột, dầm, sàn', area: `${totalFloorArea}m²`, price: baseRate*profiles.breakdownRatios.tho.khung, sum: khung },
          { name: 'Tường xây', area: `${totalFloorArea}m²`, price: baseRate*profiles.breakdownRatios.tho.tuong, sum: tuong },
          { name: 'Mái', area: `${roofArea}m²`, price: baseRate*profiles.breakdownRatios.tho.mai, sum: mai },
          { name: 'Điện nước âm tường', area: `${totalFloorArea}m²`, price: baseRate*profiles.breakdownRatios.tho.dien, sum: dien },
        ]
      },
      {
        id: 2, title: '2. Hoàn thiện', total: totalHoanThien, pct: ((totalHoanThien/totalCost)*100).toFixed(1) + '%',
        items: [
          { name: 'Ốp lát gạch', area: `${totalFloorArea}m²`, price: finishingRate*profiles.breakdownRatios.hoanthien.oplat, sum: oplat },
          { name: 'Sơn nước', area: `${totalFloorArea}m²`, price: finishingRate*profiles.breakdownRatios.hoanthien.son, sum: son },
          { name: 'Trần thạch cao', area: `${totalFloorArea}m²`, price: finishingRate*profiles.breakdownRatios.hoanthien.tranthachcao, sum: tran },
          { name: 'Cửa đi, cửa sổ', area: `${totalFloorArea}m²`, price: finishingRate*profiles.breakdownRatios.hoanthien.cua, sum: cua },
          { name: 'Thiết bị vệ sinh', area: `${totalFloorArea}m²`, price: finishingRate*profiles.breakdownRatios.hoanthien.tbvs, sum: tbvs },
          { name: 'Thiết bị điện', area: `${totalFloorArea}m²`, price: finishingRate*profiles.breakdownRatios.hoanthien.thietbidien, sum: tbdien },
        ]
      },
      {
        id: 3, title: '3. Thiết bị', total: totalThietbi, pct: ((totalThietbi/totalCost)*100).toFixed(1) + '%',
        items: thietbiItems
      },
      {
        id: 4, title: '4. Chi phí khác', total: totalKhac, pct: ((totalKhac/totalCost)*100).toFixed(1) + '%',
        items: khacItems
      }
    ]
  };
};
