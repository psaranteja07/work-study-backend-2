const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const WorkHours = sequelize.define('WorkHours', {
  id: {
    type: DataTypes.BIGINT,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.BIGINT,
    field: 'user_id',
    allowNull: false
  },
  jobId: {
    type: DataTypes.BIGINT,
    field: 'job_id',
    allowNull: false
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  hoursWorked: {
    type: DataTypes.DECIMAL(4, 2),
    field: 'hours_worked',
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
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
  tableName: 'work_hours',
  timestamps: true,
  underscored: false
});

module.exports = WorkHours;
