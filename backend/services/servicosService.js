import * as servicosRepository from "../repositories/servicosRepository.js"

const createServicos = async ({descricao}) => {
    const servico = await servicosRepository.getServicosByDescricao(descricao)
    console.log(servico.length > 0)
    if (servico.length > 0) {
        console.log("Entrou no if do 409")
        const error = new Error("Serviço já existe")
        error.status = 409
        throw error
    }
    await servicosRepository.createServico({descricao})
}

export {
    createServicos
}