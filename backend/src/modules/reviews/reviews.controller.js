const reviewsService = require('./reviews.service');

const getAllReviewsAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search } = req.query;
    const items = await reviewsService.getAllReviewsAdmin(search);
    res.status(200).json({ status: 'success', data: items });
  } catch (error) { next(error); }
};

const deleteReviewAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await reviewsService.deleteReviewAdmin(id);
    res.status(200).json({ status: 'success', message: 'Xóa đánh giá thành công' });
  } catch (error) { next(error); }
};

module.exports = {
  getAllReviewsAdmin,
  deleteReviewAdmin
};
