import * as usuariosService from "../services/usuariosService.js"


const createUsuario = async (req, res) => {
    const { usuario, senha, role_id } = req.body
    try {
        if (!usuario || !senha || !role_id) {
            return res.status(400).send({ mensagem: "Verifique os campos obrigatórios" })

        }
        const usuarioCriado = await usuariosService.createUsuario({ usuario, senha, role_id })
        return res.status(201).send({ mensagem: "Usuário criado com sucesso", usuario: usuarioCriado })
    } catch (error) {
        return res.status(500).send({ mensagem: "Erro ao criar usuário", error: error.message })
    }
}

const loginUsuario = async (req, res) => {
    try {
        const { usuario, senha } = req.body
        if (!usuario || !senha) {
            return res.status(400).send({ mensagem: "Verifique os campos obrigatórios" })

        }

        const usuarioLogado = await usuariosService.loginUsuario({ usuario, senha })
        return res.status(200).send({ mensagem: "Login realizado com sucesso", usuarioLogado })
    } catch (error) {
        res.status(500).send({ mensagem: "Erro ao fazer login", error: error.message })
    }
}

export {
    createUsuario,
    loginUsuario
}