const getHomeInfo = (req, res) => {
  res.status(200).json({
    message: 'Welcome to HomeMatch API',
    version: '1.0.0',
    status: 'Running'
  });
};

module.exports = {
  getHomeInfo
};
