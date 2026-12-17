import sequelize from "../db.js";
import FormaPagamento from "../models/FormaPagamento.js";
import Pagamento from "../models/Pagamento.js";

const descricoes = ["Pix", "Cartão", "Boleto", "Dinheiro"];

try {
    await FormaPagamento.sync();
    await Pagamento.sync();

    for (const descricao of descricoes) {
        await FormaPagamento.findOrCreate({ where: { descricao } });
    }

    console.log("Formas de pagamento inicializadas.");
} catch (error) {
    console.error("Erro ao inicializar formas de pagamento:", error);
    process.exitCode = 1;
} finally {
    await sequelize.close();
}