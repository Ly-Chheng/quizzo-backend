const { DataTypes } = require('sequelize');
const { databaseConfig } = require('../../config/index');
const User = require('./user.model'); // Import the User model

const RefreshToken = databaseConfig.sequelize.define('RefreshToken', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  // The token string itself. This should be unique.
  token: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  // This is a foreign key that links a token to a user.
  // The column will automatically be named 'userId'.
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users', // The name of the target table.
      key: 'id',      // The name of the target column.
    },
  },
  // An optional expiration date for the token.
  expires: {
    type: DataTypes.DATE,
    allowNull: false,
  },
}, {
  // Other model options.
  tableName: 'refresh_tokens',
});

// Define the association: A RefreshToken belongs to a single User.
RefreshToken.belongsTo(User, {
  foreignKey: 'userId',
  onDelete: 'CASCADE', // If a user is deleted, their tokens should be deleted too.
});

module.exports = RefreshToken;
