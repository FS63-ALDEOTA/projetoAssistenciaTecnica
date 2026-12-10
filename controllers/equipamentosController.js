import * as equipamentosRepository from "../repositories/equipamentosRepository.js"

const getEquipamentosByClient = (req, res) => {
    try {
        return res.status(200).send("Busca todos os equipamentos pelo Id do cliente.");
    } catch (error) {
        return res.status(500).send("Erro na requisição.", error)
    }
}

const getEquipamentoById = async (req, res) => {
    try{
        const {id} = req.params
        const equipamento = await client.query('SELECT * FROM equipamentos WHERE id = $1', [id])
        return res.status(200).send(equipamento.rows)
    } catch (error){
        return res.status(500).send("Erro na requisição", error)
    }
}

const createEquipamento = async (req, res) => {
    try {
        const { cliente_id, tipo_id, marca_id, cor, tamanho, ano, serie, descricao } = req.body || {}
        const ids = [cliente_id, tipo_id, marca_id]
        if (!ids.every((id) => Number.isInteger(Number(id)) && Number(id) > 0)) {
            return res.status(400).send({ mensagem: "cliente_id, tipo_id e marca_id são obrigatórios e devem ser números válidos." })
        }

        const equipamento = await equipamentosRepository.createEquipamento({
            cliente_id: Number(cliente_id),
            tipo_id: Number(tipo_id),
            marca_id: Number(marca_id),
            cor,
            tamanho,
            ano,
            serie,
            descricao
        })
        return res.status(201).json(equipamento)
    } catch (error) {
        console.error("Erro ao criar equipamento:", error)
        return res.status(500).send({ mensagem: "Erro ao criar equipamento." })
    }
}

const updateEquipamento = (req, res) => {
    try {
        return res.status(200).send("Altera 1 equipamento.");
    } catch (error) {
        return res.status(500).send("Erro na requisição.", error.message)
    }
}

const deleteEquipamento = (req, res) => {
    try {
        return res.status(200).send("Deleta 1 equipamento.");
    } catch (error) {
        return res.status(500).send("Erro na requisição.", error.message)
    }
}

export {
    getEquipamentosByClient,
    getEquipamentoById,
    createEquipamento,
    updateEquipamento,
    deleteEquipamento,
}
