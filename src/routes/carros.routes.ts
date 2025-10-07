import { Router } from "express";
import { CarroController } from "../controllers/carros.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Carros
 *   description: API de gerenciamento de carros
 */

/**
 * @swagger
 * /carros:
 *   get:
 *     summary: Retorna todos os carros
 *     tags: [Carros]
 */
router.get("/", CarroController.listarTodos);

/**
 * @swagger
 * /carros/{id}:
 *   get:
 *     summary: Retorna um carro pelo ID
 *     tags: [Carros]
 */
router.get("/:id", CarroController.listarPorId);

/**
 * @swagger
 * /carros:
 *   post:
 *     summary: Cadastra um novo carro
 *     tags: [Carros]
 */
router.post("/", CarroController.criar);

/**
 * @swagger
 * /carros/{id}:
 *   put:
 *     summary: Atualiza um carro existente
 *     tags: [Carros]
 */
router.put("/:id", CarroController.atualizar);

/**
 * @swagger
 * /carros/{id}:
 *   delete:
 *     summary: Deleta um carro
 *     tags: [Carros]
 */
router.delete("/:id", CarroController.deletar);

export default router;
