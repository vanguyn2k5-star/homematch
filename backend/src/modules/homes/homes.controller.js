const homesService = require('./homes.service');

const getMyHomes = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const homes = await homesService.getMyHomes(userId);
    res.status(200).json({ status: 'success', data: homes });
  } catch (err) {
    next(err);
  }
};

const getHomeById = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const homeId = req.params.id;
    const home = await homesService.getHomeById(userId, homeId);
    res.status(200).json({ status: 'success', data: home });
  } catch (err) {
    next(err);
  }
};

const createHome = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const home = await homesService.createHome(userId, req.body);
    res.status(201).json({ status: 'success', data: home, message: 'Thêm nhà thành công' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getMyHomes,
  getHomeById,
  createHome
};
