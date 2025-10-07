import { Request, Response } from "express";
import { prisma } from "../prismaClient";
import { z } from "zod";

const clienteSchema = z.object({
  nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("Email inválido"),
});

export class ClienteController {
  static async listarTodos(req: Request, res: Response) {
    const clientes = await prisma.cliente.findMany({ include: { vendas: true } });
    res.json(clientes);
  }

  static async listarPorId(req: Request, res: Response) {
    const cliente = await prisma.cliente.findUnique({
      where: { id: Number(req.params.id) },
      include: { vendas: true },
    });
    if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });
    res.json(cliente);
  }

  static async criar(req: Request, res: Response) {
    const parse = clienteSchema.safeParse(req.body);
    if (!parse.success) return res.status(400).json(parse.error);
    const cliente = await prisma.cliente.create({ data: parse.data });
    res.status(201).json(cliente);
  }

  static async atualizar(req: Request, res: Response) {
    const parse = clienteSchema.safeParse(req.body);
    if (!parse.success) return res.status(400).json(parse.error);
    const cliente = await prisma.cliente.update({
      where: { id: Number(req.params.id) },
      data: parse.data,
    });
    res.json(cliente);
  }

  static async deletar(req: Request, res: Response) {
    await prisma.cliente.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Cliente deletado com sucesso" });
  }
}
