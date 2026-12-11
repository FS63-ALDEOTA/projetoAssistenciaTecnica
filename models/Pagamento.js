import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import OrdemServico from "./OrdemServico.js";
import FormaPagamento from "./FormaPagamento.js";

const Pagamento = sequelize.define("Pagamento",{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    ordem_servico_id:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    forma_pagamento_id:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    valor:{
        type: DataTypes.DECIMAL(10, 2)
    },
    data_vencimento:{
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    pago_em:{
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: DataTypes.NOW
    },
    criado_em:{
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
},{
    tableName: "pagamentos",
    timestamps: false
});

Pagamento.belongsTo(OrdemServico, {
    foreignKey: "ordem_servico_id"
})
Pagamento.belongsTo(FormaPagamento, {
    foreignKey: "forma_pagamento_id"
})

export default Pagamento;