
import express from "express";

import {
  listarConsultas,
  excluirConsulta
} from "../controllers/agenda.controller.js";

const router = express.Router();

router.get(
  "/consultas",
  listarConsultas
);

router.delete(
  "/consultas/:id",
  excluirConsulta
);

export default router;
