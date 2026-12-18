const DESIGN_IMAGE_COUNT = 8;

const getAssetImage = (index) =>
  `/images/thiet-ke/design-${(index % DESIGN_IMAGE_COUNT) + 1}.jpg`;

export const normalizeDesignAssets = (design, index = 0) => {
  if (!design) return design;

  // Use design's own image if defined, otherwise fallback to numbered design asset
  const image = design.img || design.image || getAssetImage(index);

  // Use design's own previews if defined and not empty
  let previews = (design.previews && design.previews.length > 0)
    ? design.previews
    : [image];

  // Deduplicate previews
  previews = Array.from(new Set(previews.filter(Boolean)));

  // Preserve existing virtual tour with its real panorama URLs and room thumbnails
  const virtualTour = design.virtualTour && design.virtualTour.enabled === true
    ? {
        ...design.virtualTour,
        enabled: true,
        scenes: (design.virtualTour.scenes || []).map((scene, sceneIndex) => ({
          ...scene,
          panoramaUrl: scene.panoramaUrl || getAssetImage(index + sceneIndex),
          thumbnail: scene.thumbnail || scene.panoramaUrl || getAssetImage(index + sceneIndex)
        }))
      }
    : { enabled: false, scenes: [] };

  return {
    ...design,
    image,
    img: image,
    previews,
    virtualTour
  };
};

export const getDesignImage = getAssetImage;
