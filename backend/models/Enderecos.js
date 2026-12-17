import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Enderecos = sequelize.define('Enderecos', {  
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    cep: {
        type: DataTypes.STRING(8)
    },
    logradouro: {
        type: DataTypes.STRING(100)
    },
    num: {
        type: DataTypes.STRING(10)
    },
    bairro: {
        type: DataTypes.STRING(30)
    },
    cidade: {
        type: DataTypes.STRING(30)
    },
    uf: {
        type: DataTypes.CHAR(2)
    },
    complemento: {
        type: DataTypes.STRING(50)
    }
}, {
    tableName: 'enderecos',
    timestamps: false
});

export default Enderecos;
