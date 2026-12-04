import { Router } from "express"
import * as usuarioController from "../controllers/usuariosController.js"

const router = Router()


router.post("/register", usuarioController.createUsuario)
router.post("/login", usuarioController.loginUsuario)

export default router