require('@dotenvx/dotenvx').config();
const mongoose = require('mongoose');
const { Sequelize } = require('sequelize');
const path = require('path');
const { logger } = require('../utils/index');
const environment = require('./environment');
const dbFile = path.join(__dirname, '../..', 'database.sqlite');

// MongoDB connection logic
const connectMongoDB = async () => {
    try {
        const conn = await mongoose.connect(environment.databaseUrl, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        logger.info(`MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        logger.error(`Error connecting to MongoDB: ${error.message}`);
        // Exiting with a failure code is a good practice for critical connection failures.
        process.exit(1);
    }
};

// This creates the Sequelize instance, which will be used to define models.
const sequelize = new Sequelize({
  dialect: process.env.DB_CONNECTION,
  storage: dbFile,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  logging: (msg) => logger.info(msg), // Use the logger for Sequelize messages
});

// SQLite3 connection logic
const connectSqliteDB = async () => {
    try {
        await sequelize.authenticate();
    } catch (error) {
        logger.error(`Error connecting to SQLite3: ${error.message}`);
        process.exit(1);
    }
};

// A unified function to connect to all databases.
const connectDatabases = async () => {
    // const mongoConnection = await connectMongoDB();
    const sqliteConnection = await connectSqliteDB();
    logger.info('All databases connected successfully!');
    // return { mongoConnection, sqliteConnection };
    return { sqliteConnection };
};

module.exports = {
    //   mongoose,
    sequelize,
    // connectMongoDB,
    connectSqliteDB,
    connectDatabases,  
};