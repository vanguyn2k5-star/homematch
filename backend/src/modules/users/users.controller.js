const usersService = require('./users.service');

const getProfile = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user.Id || req.user.UserId;
    const profile = await usersService.getProfileById(userId);
    res.status(200).json({
      status: 'success',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user.Id || req.user.UserId;
    const { FullName, Phone, name, phone } = req.body;
    
    // Accept either case to be flexible with frontend
    const updateData = {};
    if (FullName || name) updateData.FullName = FullName || name;
    if (Phone || phone) updateData.Phone = Phone || phone;
    
    const profile = await usersService.updateProfile(userId, updateData);
    res.status(200).json({
      status: 'success',
      message: 'Profile updated successfully',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

const changePassword = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user.Id || req.user.UserId;
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ status: 'error', message: 'Vui lòng cung cấp mật khẩu hiện tại và mật khẩu mới' });
    }
    
    await usersService.changePassword(userId, currentPassword, newPassword);
    res.status(200).json({
      status: 'success',
      message: 'Đổi mật khẩu thành công',
    });
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message });
  }
};

const uploadAvatar = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user.Id || req.user.UserId;
    const { avatarBase64 } = req.body;
    
    if (!avatarBase64) {
      return res.status(400).json({ status: 'error', message: 'Không có dữ liệu ảnh' });
    }
    
    const profile = await usersService.uploadAvatar(userId, avatarBase64);
    res.status(200).json({
      status: 'success',
      message: 'Cập nhật ảnh đại diện thành công',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

const deleteAccount = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user.Id || req.user.UserId;
    const { password } = req.body;
    
    if (!password) {
      return res.status(400).json({ status: 'error', message: 'Vui lòng cung cấp mật khẩu để xác nhận' });
    }
    
    await usersService.deleteAccount(userId, password);
    res.status(200).json({
      status: 'success',
      message: 'Tài khoản đã được xóa',
    });
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
  uploadAvatar,
  deleteAccount,
  getAllUsersAdmin: async (req, res, next) => {
    try {
      if (req.user.Role !== 'Admin' && req.user.role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
      const { search, role, status } = req.query;
      const users = await usersService.getAllUsersAdmin(search, role, status);
      res.status(200).json({ status: 'success', data: users });
    } catch (error) { next(error); }
  },
  changeUserStatusAdmin: async (req, res, next) => {
    try {
      if (req.user.Role !== 'Admin' && req.user.role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
      const { id } = req.params;
      const { status } = req.body;
      await usersService.changeUserStatusAdmin(id, status);
      res.status(200).json({ status: 'success', message: 'Cập nhật trạng thái thành công' });
    } catch (error) { next(error); }
  },
  deleteUserAdmin: async (req, res, next) => {
    try {
      if (req.user.Role !== 'Admin' && req.user.role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
      const { id } = req.params;
      await usersService.deleteUserAdmin(id);
      res.status(200).json({ status: 'success', message: 'Xóa người dùng thành công' });
    } catch (error) { next(error); }
  }
};
