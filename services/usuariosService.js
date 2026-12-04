import * as usuariosRepository from "../repositories/usuariosRepository.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const createUsuario = async (dados) => {
// verifica se já é cadastrado
const usuarioExiste = await usuariosRepository.buscarUmUsuario(dados.usuario)
  if (usuarioExiste) {
     const error = new Error("Usuário já existe")
     error.status = 409 //conflict
     throw error
  }
  const senhaCriptografada = await bcrypt.hash(dados.senha, process.env.BCRYPT_ROUNDS, (err, senhaHash) => {
        if (err) {
            throw new Error("Erro na requisição")
        }
    return senhaHash
  })
  console.log("Passou da criptografia")
  console.log("Senha criptografada: ", senhaCriptografada)
  const usuarioCriado = await usuariosRepository.createUsuario(dados.usuario, senhaCriptografada, dados.role_id)
  return {
    user_id: usuarioCriado.id,
    username: usuarioCriado.usuario
  }
}

const loginUsuario = async (dados) => {
// comparar senha e verificar se usuario condiz com senha
const usuarioExiste = await usuariosRepository.buscarUmUsuario(dados.usuario)
  if (!usuarioExiste) {
     const error = new Error("Usuário ou senha inválidos")
     error.status = 401 //non-authorized
     throw error
  }
  const senhaValida = await bcrypt.compare(dados.senha, usuarioExiste.senha)
  if (!senhaValida) {
    const error = new Error("Usuário ou senha inválidos")
     error.status = 401 //non-authorized
     throw error
  }
  const token = jwt.sign({id: usuarioExiste.id,usuario: usuarioExiste.usuario}, process.env.JWT_SECRET, {expiresIn: "2m"})
  return {
    token,
    user: {
        usuario: usuarioExiste.usuario
    }
  }

}

export {
    createUsuario,
    loginUsuario
}