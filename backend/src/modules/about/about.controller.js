const aboutService = require('./about.service');

const getStats = async (req, res) => {
  try {
    const stats = await aboutService.getAboutStats();
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching about stats:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi lấy dữ liệu thống kê.'
    });
  }
};

module.exports = {
  getStats
};
