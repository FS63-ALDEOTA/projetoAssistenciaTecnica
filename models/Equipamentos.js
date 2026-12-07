import { DataTypes } from 'sequelize';
import sequelize from '../db.js';
import Clientes from './Clientes.js';
import Marcas from './Marcas.js';
import Tipos from './Tipos.js';
import EquipamentosOS from './EquipamentosOS.js';

const Equipamentos = sequelize.define('Equipamentos', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    cliente_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    tipo_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    marca_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    cor: {
        type: DataTypes.STRING(15)
    },
    tamanho: {
        type: DataTypes.STRING(20)
    },
    ano: {
        type: DataTypes.CHAR(4)
    },
    serie: {
        type: DataTypes.STRING(15)
    },
    descricao: {
        type: DataTypes.STRING(255)
    },
    criado_em: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'equipamentos',
    timestamps: false
});


// Cliente 1:N Equipamentos
Equipamentos.belongsTo(Clientes, {
    foreignKey: 'cliente_id',
});


// Marca 1:N Equipamentos
Equipamentos.belongsTo(Marcas, {
    foreignKey: 'marca_id',
});


// Tipo 1:N Equipamentos
Equipamentos.belongsTo(Tipos, {
    foreignKey: 'tipo_id',
});





export default Equipamentos;