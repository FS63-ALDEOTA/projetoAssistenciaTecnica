import Clientes from "../models/Clientes.js"
import Enderecos from "../models/Enderecos.js"


const getClientes = async () => {
   return await Clientes.findAll({
    include: {
        model: Enderecos
    }
   })
}

const getClientByEmail = async (email) => {
    return await Clientes.findOne({
        where:{ email: email}
    })
}


const createCliente = async ({nome, cpf, email, telefone, endereco_id}) => {
    return await Clientes.create({nome, cpf, email, telefone, endereco_id})
}


export {
    getClientes,
    createCliente,
    getClientByEmail
}