import { Request, Response } from "express";
import { prisma } from "../prismaClient";
import { z } from "zod";

const vendaSchema = z.object({
  clienteId: z.number(),
  carroId: z.number(),
});

export class VendaController {
  static async listarTodas(req: Request, res: Response) {
    const vendas = await prisma.venda.findMany({
      include: { cliente: true, carro: true },
    });
    res.json(vendas);
  }

  static async listarPorId(req: Request, res: Response) {
    const venda = await prisma.venda.findUnique({
      where: { id: Number(req.params.id) },
      include: { cliente: true, carro: true },
    });
    if (!venda) return res.status(404).json({ error: "Venda não encontrada" });
    res.json(venda);
  }

  static async criar(req: Request, res: Response) {
    const parse = vendaSchema.safeParse(req.body);
    if (!parse.success) return res.status(400).json(parse.error);
    const venda = await prisma.venda.create({ data: parse.data });
    res.status(201).json(venda);
  }

  static async atualizar(req: Request, res: Response) {
    const parse = vendaSchema.safeParse(req.body);
    if (!parse.success) return res.status(400).json(parse.error);
    const venda = await prisma.venda.update({
      where: { id: Number(req.params.id) },
      data: parse.data,
    });
    res.json(venda);
  }

  static async deletar(req: Request, res: Response) {
    await prisma.venda.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Venda deletada com sucesso" });
  }
}
