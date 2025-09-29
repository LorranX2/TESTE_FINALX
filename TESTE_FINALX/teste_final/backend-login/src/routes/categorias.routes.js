// /routes/categorias.routes.js

import { Router } from "express";
import { criarCategoria, listarCategorias, atualizarCategoria, deletarCategoria } from "../controllers/categorias.controller.js";

const router = Router();

router.post("/categorias", criarCategoria);
router.get("/categorias", listarCategorias);
router.put("/categorias/:id", atualizarCategoria);   // NOVO
router.delete("/categorias/:id", deletarCategoria);  // NOVO

export default router;
