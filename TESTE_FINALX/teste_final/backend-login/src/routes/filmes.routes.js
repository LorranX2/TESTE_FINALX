// /routes/filmes.routes.js

import { Router } from "express";
import { criarFilme, listarFilmes, atualizarFilme, deletarFilme  } from "../controllers/filmes.controller.js";

const router = Router();

router.post("/filmes", criarFilme);
router.get("/filmes", listarFilmes);
router.put("/filmes/:id", atualizarFilme);   // NOVO
router.delete("/filmes/:id", deletarFilme);  // NOVO

export default router;
