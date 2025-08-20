const { DataTypes } = require('sequelize');
const { databaseConfig } = require('../../config/index');
const User = require('./user.model'); // Import the User model

const VerifyOTP = databaseConfig.sequelize.define('VerifyOTP', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  // The OTP string itself. This should be unique.
  otp: {
    type: DataTypes.INTEGER,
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
  // An optional counter for the number of attempts.
  counter: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  // Other model options.
  tableName: 'verify_otps',
});

// Define the association: A VerifyOTP belongs to a single User.
VerifyOTP.belongsTo(User, {
  foreignKey: 'userId',
  onDelete: 'CASCADE', // If a user is deleted, their OTPs should be deleted too.
});

module.exports = VerifyOTP;
