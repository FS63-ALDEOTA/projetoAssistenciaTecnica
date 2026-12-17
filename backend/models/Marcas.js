

import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Marcas = sequelize.define('Marcas', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  descricao: {
    type: DataTypes.STRING(100),
    allowNull: false
  }
}, {
  tableName: 'marcas',
  timestamps: false 
});


export default Marcas;