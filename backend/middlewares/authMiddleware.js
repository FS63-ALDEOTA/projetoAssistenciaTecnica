import jwt from "jsonwebtoken"
import mostrarMensagem from "../utils/mensagem.js"

const authMiddleware = (req, res, next) => {
    mostrarMensagem('info', "Inicio da função authMiddleware")
    const pegarToken = req.headers.authentication

    console.log(req.headers)
    if (!pegarToken) {
        return res.status(404).send({ mensagem: "Token não encontrado" })
    }
    const token = pegarToken.split(' ')[1]


    mostrarMensagem('info', "Pegou token - função authMiddleware")
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).send({ mensagem: "Token inválido" })
        }
        req.user = user
        mostrarMensagem('success', "Passou pelo jwt.verify - função authMiddleware")
        next()
    })
}

export default authMiddleware