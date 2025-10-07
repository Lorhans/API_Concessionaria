import { Router, Request, Response } from "express";
import { prisma } from "../prismaClient";
import { z } from "zod";

const router = Router();

// -------------------------
// Zod Schema (validação)
// -------------------------
const vendaSchema = z.object({
  clienteId: z.number(),
  carroId: z.number(),
});

// -------------------------
// Swagger Doc
// -------------------------
/**
 * @swagger
 * tags:
 *   name: Vendas
 *   description: Endpoints para gerenciamento de vendas
 */

/**
 * @swagger
 * /vendas:
 *   get:
 *     summary: Retorna todas as vendas (com cliente e carro)
 *     tags: [Vendas]
 */
router.get("/", async (_req: Request, res: Response) => {
  const vendas = await prisma.venda.findMany({
    include: {
      cliente: true,
      carro: true,
    },
  });
  res.json(vendas);
});

/**
 * @swagger
 * /vendas/{id}:
 *   get:
 *     summary: Retorna uma venda específica pelo ID
 *     tags: [Vendas]
 */
router.get("/:id", async (req: Request, res: Response) => {
  const venda = await prisma.venda.findUnique({
    where: { id: Number(req.params.id) },
    include: {
      cliente: true,
      carro: true,
    },
  });
  if (!venda) return res.status(404).json({ error: "Venda não encontrada" });
  res.json(venda);
});

/**
 * @swagger
 * /vendas:
 *   post:
 *     summary: Cria uma nova venda
 *     tags: [Vendas]
 */
router.post("/", async (req: Request, res: Response) => {
  const parse = vendaSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json(parse.error);

  const { clienteId, carroId } = parse.data;

  const venda = await prisma.venda.create({
    data: { clienteId, carroId },
  });

  res.json(venda);
});

/**
 * @swagger
 * /vendas/{id}:
 *   put:
 *     summary: Atualiza uma venda existente
 *     tags: [Vendas]
 */
router.put("/:id", async (req: Request, res: Response) => {
  const parse = vendaSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json(parse.error);

  cons
