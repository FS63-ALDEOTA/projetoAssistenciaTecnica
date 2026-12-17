import * as servicosRepository from "../repositories/servicosRepository.js"

const getServicos = async () => {
    return await servicosRepository.getServicos()
}

const getServicosById = async (id) => {
    return await servicosRepository.getServicosById(id)
}

const createServico = async ({ descricao }) => {

    const servico = await servicosRepository.getServicosByDescricao(descricao)

    if (servico.length > 0) {
        const error = new Error("Serviço já existe")
        error.status = 409
        throw error
    }

    return await servicosRepository.createServico({ descricao })
}

const updateServico = async (id, descricao) => {

    const servico = await servicosRepository.getServicosById(id)

    if (!servico) {
        const error = new Error("Serviço não encontrado")
        error.status = 404
        throw error
    }

    return await servicosRepository.updateServico(id, descricao)
}

export {
    getServicos,
    getServicosById,
    createServico,
    updateServico
}
