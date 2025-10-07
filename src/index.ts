import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Banco de dados temporário (em memória)
const carros = [
  {
    id: 1,
    marca: "Toyota",
    modelo: "Corolla",
    ano: 2022,
    preco: 120000,
  },
  {
    id: 2,
    marca: "Honda",
    modelo: "Civic",
    ano: 2021,
    preco: 110000,
  },
];

// Rota GET - listar todos os carros
app.get("/carros", (req, res) => {
  res.json(carros);
});

// Rota GET - buscar carro por ID
app.get("/carros/:id", (req, res) => {
  const id = Number(req.params.id);
  const carro = carros.find((c) => c.id === id);

  if (!carro) {
    return res.status(404).json({ erro: "Carro não encontrado." });
  }

  res.json(carro);
});

// Rota POST - adicionar novo carro
app.post("/carros", (req, res) => {
  const novoCarro = req.body;

  // Cria um ID automático
  novoCarro.id = carros.length ? carros[carros.length - 1].id + 1 : 1;

  carros.push(novoCarro);
  res.status(201).json(novoCarro);
});

// Rota PUT - atualizar carro existente
app.put("/carros/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = carros.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Carro não encontrado." });
  }

  carros[index] = { ...carros[index], ...req.body };
  res.json(carros[index]);
});

// Rota DELETE - remover carro
app.delete("/carros/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = carros.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Carro não encontrado." });
  }

  carros.splice(index, 1);
  res.status(204).send(); // 204 = No Content
});

app.listen(port, () => {
  console.log(`🚗 API da Concessionária rodando na porta ${port}`);
});
