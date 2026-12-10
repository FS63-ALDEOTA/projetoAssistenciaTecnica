import Usuarios from "../models/Usuarios.js"


const buscarUmUsuario = async (usuario) => {
 return await Usuarios.findOne({
    where: {
        usuario
    }
 })
}


const createUsuario = async (usuario, senha, role_id) => {
    const user = await Usuarios.create({usuario, senha, role_id})
    return {
        id: user.id,
        usuario: user.usuario
    }
}

export {
    createUsuario,
    buscarUmUsuario,
}