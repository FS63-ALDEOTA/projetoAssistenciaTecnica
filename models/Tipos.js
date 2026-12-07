import {DataTypes} from 'sequelize';
import sequelize from '../db.js'

const Tipos = sequelize.define('Tipos', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true
  },
  descricao: {
    type: DataTypes.STRING(100),
    allowNull: false,
  }
},
{
  tableName: 'tipos',
  timestamps: false
}
);

export default Tipos