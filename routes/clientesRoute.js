import { Router } from "express"

// import {
//     getClientes,
//     getClienteById,
//     createCliente,
//     updateCliente
// } from "../controllers/clientesController"

import * as clienteController from "../controllers/clientesController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
const router = Router()

router.use(authMiddleware)

router.get("/", clienteController.getClientes)
router.get("/:id", clienteController.getClienteById)
router.post("/", clienteController.createCliente)
router.put("/:id", clienteController.updateCliente)

export default router