import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const FormaPagamento = sequelize.define("FormaPagamento", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    descricao: {
        type: DataTypes.STRING(30),
        allowNull: false,
        unique: true
    }
}, {
    tableName: "formas_pagamento",
    timestamps: false
});

export default FormaPagamento;