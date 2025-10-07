import { Router, Request, Response } from "express";
import { prisma } from "../prismaClient";
import { z } from "zod";

const router = Router();

// -------------------------
// Zod Schema (validação)
// -------------------------
const clienteSchema = z.object({
  nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("Email inválido"),
});

// -------------------------
// Swagger Doc
// -------------------------
/**
 * @swagger
 * tags:
 *   name: Clientes
 *   description: Endpoints para gerenciamento de clientes
 */

/**
 * @swagger
 * /clientes:
 *   get:
 *     summary: Retorna todos os clientes
 *     tags: [Clientes]
 */
router.get("/", async (_req: Request, res: Response) => {
  const clientes = await prisma.cliente.findMany({
    include: { vendas: true },
  });
  res.json(clientes);
});

/**
 * @swagger
 * /clientes/{id}:
 *   get:
 *     summary: Retorna um cliente específico pelo ID
 *     tags: [Clientes]
 */
router.get("/:id", async (req: Request, res: Response) => {
  const cliente = await prisma.cliente.findUnique({
    where: { id: Number(req.params.id) },
    include: { vendas: true },
  });
  if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });
  res.json(cliente);
});

/**
 * @swagger
 * /clientes:
 *   post:
 *     summary: Cria um novo cliente
 *     tags: [Clientes]
 */
router.post("/", async (req: Request, res: Response) => {
  const parse = clienteSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json(parse.error);

  const cliente = await pris
