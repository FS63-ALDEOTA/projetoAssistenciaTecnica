import * as usuariosService from "../services/usuariosService.js"


const createUsuario = async (req, res) => {
    const {usuario, senha, role_id} = req.body

    if (!usuario || !senha || !role_id) {
        req.status(400).send({mensagem: "Verifique os campos obrigatórios"})
    }
    try {
        const usuarioCriado = await usuariosService.createUsuario({usuario, senha, role_id})
        res.status(201).send({mensagem: "Usuário criado com sucesso", usuario: usuarioCriado})
    } catch (error) {
        res.status(500).send({mensagem: "Erro ao criar usuário", error: error.message})
    }
}

const loginUsuario = async (req, res) => {
    const {usuario, senha} = req.body
     if (!usuario || !senha) {
        req.status(400).send({mensagem: "Verifique os campos obrigatórios"})
    }
 try {
    const usuario = await usuariosService.loginUsuario({usuario, senha})
    res.status(200).send({mensagem: "Login realizado com sucesso", usuario})
 } catch (error) {
     res.status(500).send({mensagem: "Erro ao fazer login", error: error.message})
 }
}

export {
    createUsuario,
    loginUsuario
}