import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Status = sequelize.define('Status', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  descricao: {
    type: DataTypes.STRING(20),
    allowNull: false 
  }
}, {
  tableName: 'status',
  timestamps: false
});



export default Status;