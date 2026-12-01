require("dotenv").config();

const path = require("node:path");
const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const porta = Number(process.env.PORT) || 3000;

const conexao = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "resort_dom_basilio",
  waitForConnections: true,
  connectionLimit: 10
});

app.use(express.json());

app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/js", express.static(path.join(__dirname, "js")));
app.use("/imagens", express.static(path.join(__dirname, "imagens")));

app.get("/api/health", async (_req, res) => {
  try {
    await conexao.query("SELECT 1");
    res.json({ servidor: "ativo", banco: "conectado" });
  } catch (erro) {
    console.error("Falha na conexão com o MariaDB:", erro.message);
    res.status(503).json({
      servidor: "ativo",
      banco: "desconectado"
    });
  }
});

const capacidadesAcomodacoes = {
  "chale-casal": 2,
  "chale-familia": 4,
  "suite-premium": 2
};

function dataISOValida(valor) {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    return false;
  }

  const data = new Date(`${valor}T00:00:00.000Z`);

  return (
    !Number.isNaN(data.getTime()) &&
    data.toISOString().slice(0, 10) === valor
  );
}

function hojeEmRecife() {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Recife",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const valores = Object.fromEntries(
    partes.map((parte) => [parte.type, parte.value])
  );

  return `${valores.year}-${valores.month}-${valores.day}`;
}

app.post("/api/reservas", async (req, res) => {
  const dados = req.body || {};

  const nome = typeof dados.nome === "string" ? dados.nome.trim() : "";
  const email =
    typeof dados.email === "string" ? dados.email.trim().toLowerCase() : "";
  const acomodacao =
    typeof dados.acomodacao === "string" ? dados.acomodacao.trim() : "";
  const entrada = dados.entrada;
  const saida = dados.saida;
  const observacoes =
    typeof dados.observacoes === "string" ? dados.observacoes.trim() : "";
  const hospedes = Number(dados.hospedes);

  const capacidade = capacidadesAcomodacoes[acomodacao];

  if (nome.length < 2 || nome.length > 100) {
    return res.status(400).json({ erro: "Informe seu nome completo." });
  }

  if (
    email.length > 150 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return res.status(400).json({ erro: "Informe um e-mail válido." });
  }

  if (capacidade === undefined) {
    return res.status(400).json({ erro: "Selecione uma acomodação válida." });
  }

  if (
    !Number.isInteger(hospedes) ||
    hospedes < 1 ||
    hospedes > capacidade
  ) {
    return res.status(400).json({
      erro: `Esta acomodação comporta de 1 a ${capacidade} hóspedes.`
    });
  }

  if (!dataISOValida(entrada) || !dataISOValida(saida)) {
    return res.status(400).json({ erro: "Informe datas válidas." });
  }

  if (entrada < hojeEmRecife()) {
    return res.status(400).json({
      erro: "A data de entrada não pode ser anterior a hoje."
    });
  }

  if (saida <= entrada) {
    return res.status(400).json({
      erro: "A saída deve ser posterior à entrada."
    });
  }

  if (observacoes.length > 500) {
    return res.status(400).json({
      erro: "As observações podem ter no máximo 500 caracteres."
    });
  }

  try {
    const [resultado] = await conexao.execute(
      `INSERT INTO reservas
        (nome, email, acomodacao, hospedes, entrada, saida, observacoes)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        nome,
        email,
        acomodacao,
        hospedes,
        entrada,
        saida,
        observacoes || null
      ]
    );

    return res.status(201).json({
      mensagem: "Solicitação registrada. A disponibilidade será confirmada pelo atendimento.",
      reservaId: resultado.insertId
    });
  } catch (erro) {
    console.error("Erro ao salvar reserva:", erro.message);

    return res.status(500).json({
      erro: "Não foi possível registrar a solicitação."
    });
  }
});

const paginasPermitidas = new Set([
  "index.html",
  "sobre.html",
  "acomodacoes.html",
  "lazer.html",
  "gastronomia.html",
  "galeria.html",
  "reservas.html",
  "contato.html"
]);

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/:pagina", (req, res, next) => {
  if (!paginasPermitidas.has(req.params.pagina)) {
    return next();
  }

  res.sendFile(path.join(__dirname, req.params.pagina));
});

app.listen(porta, "127.0.0.1", () => {
  console.log(`Site disponível em http://127.0.0.1:${porta}`);
});