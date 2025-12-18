const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SystemLog = sequelize.define('SystemLog', {
  key: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  value: {
    type: DataTypes.DATE, // Untuk menyimpan timestamp terakhir sync
    allowNull: false,
  },
}, {
  tableName: 'system_logs',
  timestamps: false,
});

module.exports = SystemLog;