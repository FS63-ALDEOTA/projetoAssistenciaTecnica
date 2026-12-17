import * as equipamentosRepository from "../repositories/equipamentosRepository.js"

const camposEditaveis = ["cliente_id", "tipo_id", "marca_id", "cor", "tamanho", "ano", "serie", "descricao"]
const camposRelacionamento = ["cliente_id", "tipo_id", "marca_id"]

const criarErro = (mensagem, status) => {
    const error = new Error(mensagem)
    error.status = status
    return error
}

const validarId = (id, nomeCampo = "Id") => {
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        throw criarErro(`${nomeCampo} deve ser um número inteiro positivo.`, 400)
    }
}

const getEquipamentosByClient = async (cliente_id) => {
    validarId(cliente_id, "cliente_id")
    return await equipamentosRepository.getEquipamentosByClient(Number(cliente_id))
}

const getEquipamentoById = async (id) => {
    validarId(id)
    const equipamento = await equipamentosRepository.getEquipamentoById(Number(id))
    if (!equipamento) {
        throw criarErro("Equipamento não encontrado.", 404)
    }
    return equipamento
}

const createEquipamento = async (dados = {}) => {
    for (const campo of camposRelacionamento) {
        validarId(dados[campo], campo)
    }

    return await equipamentosRepository.createEquipamento({
        cliente_id: Number(dados.cliente_id),
        tipo_id: Number(dados.tipo_id),
        marca_id: Number(dados.marca_id),
        cor: dados.cor,
        tamanho: dados.tamanho,
        ano: dados.ano,
        serie: dados.serie,
        descricao: dados.descricao
    })
}

const updateEquipamento = async (id, dados = {}) => {
    validarId(id)

    const camposRecebidos = Object.keys(dados)
    if (camposRecebidos.length === 0 || camposRecebidos.some((campo) => !camposEditaveis.includes(campo))) {
        throw criarErro("Informe ao menos um campo válido para atualização.", 400)
    }

    for (const campo of camposRelacionamento) {
        if (dados[campo] !== undefined) {
            validarId(dados[campo], campo)
        }
    }

    const dadosAtualizacao = { ...dados }
    for (const campo of camposRelacionamento) {
        if (dadosAtualizacao[campo] !== undefined) {
            dadosAtualizacao[campo] = Number(dadosAtualizacao[campo])
        }
    }

    const atualizado = await equipamentosRepository.updateEquipamento(Number(id), dadosAtualizacao)
    if (!atualizado) {
        throw criarErro("Equipamento não encontrado.", 404)
    }
    return atualizado
}

const deleteEquipamento = async (id) => {
    validarId(id)
    const excluido = await equipamentosRepository.deleteEquipamento(Number(id))
    if (!excluido) {
        throw criarErro("Equipamento não encontrado.", 404)
    }
    return excluido
}

export {
    getEquipamentosByClient,
    getEquipamentoById,
    createEquipamento,
    updateEquipamento,
    deleteEquipamento
}