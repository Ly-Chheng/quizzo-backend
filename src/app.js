const express = require("express");
const bodyParser = require('body-parser');
const cors = require('cors');
const { swaggerConfig, databaseConfig } = require('../src/config/index');
const { logger } = require('../src/utils/index');
const { errorHandler } = require('../src/api/middlewares/index');
const routes = require('../src/api/routes/index');
require('../src/db/models/index');
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(errorHandler);

app.use('/api', routes);

const startServer = async () => {
  try {
    await databaseConfig.connectDatabases();
    // await databaseConfig.sequelize.sync({ alter: true }); // alter: true will update the schema if it changes.
    // logger.info('All Sequelize models synchronized successfully.');
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

swaggerConfig(app);
startServer();

module.exports = app;