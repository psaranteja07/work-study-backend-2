const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Job = sequelize.define('Job', {
  id: {
    type: DataTypes.BIGINT,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  department: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  location: {
    type: DataTypes.STRING(150),
    defaultValue: 'On Campus'
  },
  hoursPerWeek: {
    type: DataTypes.INTEGER,
    field: 'hours_per_week',
    allowNull: false,
    defaultValue: 10
  },
  payPerHour: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'pay_per_hour',
    allowNull: false,
    defaultValue: 12.00
  },
  status: {
    type: DataTypes.ENUM('OPEN', 'CLOSED'),
    defaultValue: 'OPEN'
  },
  postedBy: {
    type: DataTypes.INTEGER,
    field: 'posted_by',
    allowNull: false
  },
  createdAt: {
    type: DataTypes.DATE,
    field: 'created_at'
  },
  updatedAt: {
    type: DataTypes.DATE,
    field: 'updated_at'
  }
}, {
  tableName: 'jobs',
  timestamps: true,
  underscored: false
});

module.exports = Job;
