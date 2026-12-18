const app = require('./app');
const config = require('./config/env');
const { connectDB } = require('./config/database');
const logger = require('./config/logger');
const { initSocket } = require('./config/socket');

let server;

// KÃ­ch hoáº¡t káº¿t ná»‘i Database tháº­t
connectDB().then(() => {
  server = app.listen(config.port, () => {
    logger.info(`Server listening on port ${config.port} in ${config.env} mode`);
  });
  
  // Khá»Ÿi táº¡o Socket.io
  initSocket(server);
  logger.info('Socket.io initialized');
});

const exitHandler = () => {
  if (server) {
    server.close(() => {
      logger.info('Server closed');
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error) => {
  logger.error(error);
  exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.on('SIGTERM', () => {
  logger.info('SIGTERM received');
  if (server) {
    server.close();
  }
});


