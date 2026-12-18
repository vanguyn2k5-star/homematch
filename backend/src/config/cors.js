const config = require('./env');

const corsOptions = {
  origin: (origin, callback) => {
    // Cho phép các port localhost trong môi trường dev (5173, 5174, 5175, 3000,...)
    if (!origin || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      return callback(null, true);
    }
    if (config.env === 'production') {
      const allowed = ['https://your-production-frontend.com'];
      return callback(null, allowed.includes(origin));
    }
    return callback(null, true);
  },
  optionsSuccessStatus: 200,
  credentials: true,
};

module.exports = corsOptions;
