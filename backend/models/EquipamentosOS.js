import { DataTypes } from 'sequelize';
import sequelize from '../db.js';
import Equipamentos from './Equipamentos.js';
import Funcionarios from './Funcionarios.js';
import Servicos from './Servicos.js';
import Status from './Status.js';

const EquipamentosOS = sequelize.define('EquipamentosOS', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    equipamento_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    status_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    funcionario_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    servico_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    observacao: {
        type: DataTypes.CHAR(255)
    },
    valor_total_item: {
        type: DataTypes.DECIMAL(10, 2)
    }
}, {
    tableName: 'equipamentos_os',
    timestamps: false
});


EquipamentosOS.belongsTo(Equipamentos, {
    foreignKey: 'equipamento_id',
});


EquipamentosOS.belongsTo(Status, {
    foreignKey: 'status_id',
});

EquipamentosOS.belongsTo(Funcionarios, {
    foreignKey: 'funcionario_id',
});

EquipamentosOS.belongsTo(Servicos, {
    foreignKey: 'servico_id',
});


export default EquipamentosOS;