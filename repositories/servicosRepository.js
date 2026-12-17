import Servicos from "../models/Servicos.js"

const getServicos = async () => {
    return await Servicos.findAll()
}

const getServicosById = async (id) => {
    return await Servicos.findByPk(id)
}

const getServicosByDescricao = async (descricao) => {
    return await Servicos.findAll({
        where: { descricao: descricao }
    })
}

const createServico = async ({ descricao }) => {
    return await Servicos.create({ descricao })
}

const updateServico = async (id, descricao) => {
    return await Servicos.update(
        { descricao },
        { where: { id } }
    )
}

export {
    getServicos,
    getServicosById,
    getServicosByDescricao,
    createServico,
    updateServico
}
