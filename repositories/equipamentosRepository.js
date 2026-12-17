import Equipamentos from "../models/Equipamentos.js"

const getEquipamentosByClient = async (cliente_id) => {
    return await Equipamentos.findAll({
        where: { cliente_id }
    })
}

const getEquipamentoById = async (id) => {
    return await Equipamentos.findByPk(id)
}

const createEquipamento = async ({ cliente_id, tipo_id, marca_id, cor, tamanho, ano, serie, descricao }) => {
    return await Equipamentos.create({
        cliente_id,
        tipo_id,
        marca_id,
        cor,
        tamanho,
        ano,
        serie,
        descricao
    })
}

const updateEquipamento = async (id, dados) => {
    const [quantidadeAtualizada] = await Equipamentos.update(dados, {
        where: { id }
    })
    return quantidadeAtualizada > 0
}

const deleteEquipamento = async (id) => {
    const quantidadeExcluida = await Equipamentos.destroy({
        where: { id }
    })
    return quantidadeExcluida > 0
}

export {
    getEquipamentosByClient,
    getEquipamentoById,
    createEquipamento,
    updateEquipamento,
    deleteEquipamento
}

