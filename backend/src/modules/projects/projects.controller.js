const projectsService = require('./projects.service');

const getMyProjects = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const projects = await projectsService.getMyProjects(userId);
    res.status(200).json({ status: 'success', data: projects });
  } catch (err) {
    next(err);
  }
};

const getProjectById = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const projectId = req.params.id;
    const project = await projectsService.getProjectById(userId, projectId);
    res.status(200).json({ status: 'success', data: project });
  } catch (err) {
    next(err);
  }
};

const createProject = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const project = await projectsService.createProject(userId, req.body);
    res.status(201).json({ status: 'success', data: project, message: 'Tạo dự án thành công' });
  } catch (err) {
    next(err);
  }
};

const getAllProjectsAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { search, status } = req.query;
    const items = await projectsService.getAllProjectsAdmin(search, status);
    res.status(200).json({ status: 'success', data: items });
  } catch (error) { next(error); }
};

const changeProjectStatusAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    const { status } = req.body;
    await projectsService.changeProjectStatusAdmin(id, status);
    res.status(200).json({ status: 'success', message: 'Updated successfully' });
  } catch (error) { next(error); }
};

const deleteProjectAdmin = async (req, res, next) => {
  try {
    if (req.user.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { id } = req.params;
    await projectsService.deleteProjectAdmin(id);
    res.status(200).json({ status: 'success', message: 'Deleted successfully' });
  } catch (error) { next(error); }
};

module.exports = {
  getMyProjects,
  getProjectById,
  createProject,
  getAllProjectsAdmin,
  changeProjectStatusAdmin,
  deleteProjectAdmin
};
