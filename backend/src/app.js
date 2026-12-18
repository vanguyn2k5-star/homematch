const express = require('express');
const cors = require('cors');
const corsOptions = require('./config/cors');
const { errorHandler } = require('./middlewares/error.middleware');
const morgan = require('./config/morgan');
const config = require('./config/env');
const routes = require('./routes');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const app = express();

// Enable CORS
app.use(cors(corsOptions));

// HTTP logging
if (config.env !== 'test') {
  app.use(morgan.successHandler);
  app.use(morgan.errorHandler);
}

// Parse json request body
app.use(express.json());

// Parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

const path = require('path');

// Swagger setup
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Serve static files for uploads
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// V1 api routes
app.use('/api/v1', routes);

// Send back a 404 error for any unknown api request
app.use((req, res, next) => {
  res.status(404).send({ message: 'Not found' });
});

// Global error handler
app.use(errorHandler);

module.exports = app;
