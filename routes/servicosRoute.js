import { Router } from "express";
import {
    getServicos,
    getServicosById,
    createServico,
    updateServicos
} from "../controllers/servicosControllers.js"

const router = Router ();

router.get ("/",getServicos);
router.get ("/:id",getServicosById);
router.post ("/",createServico);
router.put ("/:id", updateServicos);

export default router;