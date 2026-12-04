import Usuarios from "../models/Usuarios.js"

const createUsuario = async (usuario, senha, role_id) => {
    return await Usuarios.create({usuario, senha, role_id})
}


const buscarUmUsuario = async (usuario) => {
 return await Usuarios.findOne({
    where: {
        usuario
    }
 })
}

export {
    createUsuario,
    buscarUmUsuario,
}