import { Request, Response } from "express";
import { prisma } from "../prismaClient";
import { z } from "zod";

const carroSchema = z.object({
  modelo: z.string(),
  marca: z.string(),
  preco: z.number(),
});

export class CarroController {
  static async listarTodos(req: Request, res: Response) {
    const carros = await prisma.carro.findMany();
    res.json(carros);
  }

  static async listarPorId(req: Request, res: Response) {
    const carro = await prisma.carro.findUnique({
      where: { id: Number(req.params.id) },
    });
    res.json(carro);
  }

  static async criar(req: Request, res: Response) {
    const parse = carroSchema.safeParse(req.body);
    if (!parse.success) return res.status(400).json(parse.error);

    const carro = await prisma.carro.create({ data: parse.data });
    res.json(carro);
  }

  static async atualizar(req: Request, res: Response) {
    const parse = carroSchema.safeParse(req.body);
    if (!parse.success) return res.status(400).json(parse.error);

    const carro = await prisma.carro.update({
      where: { id: Number(req.params.id) },
      data: parse.data,
    });
    res.json(carro);
  }

  static async deletar(req: Request, res: Response) {
    await prisma.carro.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Carro deletado com sucesso" });
  }
}
