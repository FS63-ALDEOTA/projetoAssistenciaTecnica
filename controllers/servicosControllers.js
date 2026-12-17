import * as ServicosService from '../services/servicosService.js'

const getServicos = async (req, res) => {
    try {
        const servicos = await ServicosService.getServicos()
        return res.status(200).send(servicos)
    } catch (error) {
        return res.status(500).send("Erro de requisição", error)
    }
}

const getServicosById = async (req, res) => {
    try {
        console.log("INICIO REQUISIÇÃO getServicosById")
        const { id } = req.params
        if (isNaN(Number(id))) {
            return res.status(400).send("Id precisa ser um número")
        }
        console.log("PASSOU VERFICAÇÃO REQUISIÇÃO getServicosById")
        const servicos = await ServicosService.getServicosById(id)
        return res.status(200).send(servicos)
    } catch (error) {
        return res.status(500).send({ mensagem: "Erro de requisição", error: error.message })
    }
}

const createServico = async (req, res) => {
    try {
        const { descricao } = req.body

        if (!descricao) {
            return res.status(400).send({ mensagem: "Descrição é obrigatória" })
        }
        await ServicosService.createServico({ descricao })
        return res.status(201).send({ mensagem: "Serviço criado com sucesso" })
    } catch (error) {
        const errorTratamento = error.status ? res.status(error.status).send({ mensagem: error.message }) : res.status(500).send({ mensagem: "Erro na requisição", error })
        return errorTratamento
    }
}

const updateServicos = async (req, res) => {
    try {
        const { id } = req.params
        const { descricao } = req.body

        if (isNaN(Number(id))) {
            return res.status (400).send ({
                mensagem: "Id precisa ser um número"
            })
        }

        if (!descricao) {
            return res.status(400).send({
                mensagem: "Descrição é obrigatória"
            })
        }

        await ServicosService.updateServico(id, descricao)

        return res.status(200).send({
            mensagem: "Serviço atualizado com sucesso"
        })

    } catch (error) {
        return res.status(error.status || 500).send({
            mensagem: error.message
        })
    }
}

export {
    getServicos,
    getServicosById,
    createServico,
    updateServicos
}