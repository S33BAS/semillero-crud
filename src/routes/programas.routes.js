import { Router } from "express";
import { getPrograma, getProgramas, postPrograma, putPrograma, deletePrograma } from "../controllers/programas.controllers.js";

const router = Router();

router.get("/programas", getProgramas);

router.get("/programas/:id", getPrograma);

router.post("/programas", postPrograma);

router.put("/programas/:id", putPrograma);

router.delete("/programas/:id", deletePrograma);

export default router;
