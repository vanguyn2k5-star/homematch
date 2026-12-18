const articlesService = require('./articles.service');

const getAllArticles = async (req, res, next) => {
  try {
    const { category, search, page, limit } = req.query;
    const items = await articlesService.getAllArticles(category, search, page, limit);
    res.status(200).json({ status: 'success', data: items });
  } catch (error) { next(error); }
};

const getArticleById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await articlesService.getArticleById(id);
    res.status(200).json({ status: 'success', data: item });
  } catch (error) { next(error); }
};

const getAllArticlesAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, status, category } = req.query;
    const items = await articlesService.getAllArticlesAdmin(search, status, category);
    res.status(200).json({ status: 'success', data: items });
  } catch (error) { next(error); }
};

const createArticleAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const authorId = req.user.id || 1;
    const result = await articlesService.createArticleAdmin(authorId, req.body);
    res.status(201).json({ status: 'success', message: 'Tạo bài viết thành công', data: result });
  } catch (error) { next(error); }
};

const updateArticleAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await articlesService.updateArticleAdmin(id, req.body);
    res.status(200).json({ status: 'success', message: 'Cập nhật bài viết thành công' });
  } catch (error) { next(error); }
};

const changeArticleStatusAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { status } = req.body;
    await articlesService.changeArticleStatusAdmin(id, status);
    res.status(200).json({ status: 'success', message: 'Cập nhật trạng thái thành công' });
  } catch (error) { next(error); }
};

const deleteArticleAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await articlesService.deleteArticleAdmin(id);
    res.status(200).json({ status: 'success', message: 'Xóa bài viết thành công' });
  } catch (error) { next(error); }
};

module.exports = {
  getAllArticles,
  getArticleById,
  getAllArticlesAdmin,
  createArticleAdmin,
  updateArticleAdmin,
  changeArticleStatusAdmin,
  deleteArticleAdmin
};
