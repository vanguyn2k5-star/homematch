const virtualTourService = require('./virtualTour.service');

const getTourByProperty = async (req, res, next) => {
  try {
    const { propertyId } = req.params;
    const tour = await virtualTourService.getTourByPropertyOrDesign({ propertyId });
    res.status(200).json({
      status: 'success',
      data: tour
    });
  } catch (err) {
    next(err);
  }
};

const getTourByDesign = async (req, res, next) => {
  try {
    const { designId } = req.params;
    const tour = await virtualTourService.getTourByPropertyOrDesign({ designId });
    res.status(200).json({
      status: 'success',
      data: tour
    });
  } catch (err) {
    next(err);
  }
};

const getDefaultTour = async (req, res, next) => {
  try {
    const tour = await virtualTourService.getTourByPropertyOrDesign({});
    res.status(200).json({
      status: 'success',
      data: tour
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTourByProperty,
  getTourByDesign,
  getDefaultTour
};
