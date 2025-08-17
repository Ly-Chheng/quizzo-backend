const { DataTypes } = require('sequelize');
const { databaseConfig } = require('../../config/index');

const Product = databaseConfig.sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
//   email: {
//     type: DataTypes.STRING,
//     allowNull: false,
//     unique: true,
//   },
//   password: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  }, 
}, {
    tableName: 'products',
});

module.exports = Product;
