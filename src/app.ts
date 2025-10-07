// app.ts
import express from "express";
import carrosRoutes from "./routes/carros.routes";
import clientesRoutes from "./routes/clientes.routes;
import vendasRoutes from "./routes/vendas.routes";
import { setupSwagger } from "./docs/swagger";

const app = express();
const port = 3000;

app.use(express.json());

// -----------------------------
// Configuração do Swagger
// -----------------------------
setupSwagger(app);

// -----------------------------
// Rotas da API
// -----------------------------
app.use("/carros", carrosRoutes);
app.use("/clientes", clientesRoutes);
app.use("/vendas", vendasRoutes);

// -----------------------------
// Inicia o servidor
// -----------------------------
app.listen(port, () => {
  console.log(`🚗 API da Concessionária rodando na porta ${port}`);
  console.log(`📘 Documentação Swagger: http://localhost:${port}/api-docs`);
});

export default app;
