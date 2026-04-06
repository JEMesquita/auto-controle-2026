import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Initialize SQLite Database
  const db = await open({
    filename: "./database.sqlite",
    driver: sqlite3.Database,
  });

  // Create tables
  await db.exec(`
    CREATE TABLE IF NOT EXISTS vehicle_info (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      brand TEXT,
      model TEXT,
      engine TEXT,
      fuel_type TEXT,
      odometer REAL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS fuel_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT,
      fuel_type TEXT,
      liters REAL,
      price_per_liter REAL,
      total_amount REAL,
      odometer REAL
    );

    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT,
      category TEXT,
      description TEXT,
      amount REAL,
      due_date TEXT,
      status TEXT DEFAULT 'pending'
    );

    CREATE TABLE IF NOT EXISTS maintenance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT,
      service_type TEXT,
      mileage INTEGER,
      cost REAL,
      next_service_mileage INTEGER
    );
  `);

  // Seed initial data if empty
  const vehicleCount = await db.get("SELECT COUNT(*) as count FROM vehicle_info");
  if (vehicleCount.count === 0) {
    await db.run(
      "INSERT INTO vehicle_info (name, brand, model, engine, fuel_type, odometer) VALUES (?, ?, ?, ?, ?, ?)",
      ["Honda Civic 2024", "Honda", "Civic Sport", "2.0L i-VTEC", "Flex / Híbrido", 12450]
    );
  }

  // API Routes
  app.get("/api/vehicle", async (req, res) => {
    const vehicle = await db.get("SELECT * FROM vehicle_info LIMIT 1");
    res.json(vehicle);
  });

  app.get("/api/fuel-logs", async (req, res) => {
    const logs = await db.all("SELECT * FROM fuel_logs ORDER BY date DESC");
    res.json(logs);
  });

  app.post("/api/fuel-logs", async (req, res) => {
    const { date, fuel_type, liters, price_per_liter, total_amount, odometer } = req.body;
    await db.run(
      "INSERT INTO fuel_logs (date, fuel_type, liters, price_per_liter, total_amount, odometer) VALUES (?, ?, ?, ?, ?, ?)",
      [date, fuel_type, liters, price_per_liter, total_amount, odometer]
    );
    await db.run("UPDATE vehicle_info SET odometer = ? WHERE id = 1", [odometer]);
    res.status(201).json({ message: "Log de combustível adicionado" });
  });

  app.delete("/api/fuel-logs/:id", async (req, res) => {
    await db.run("DELETE FROM fuel_logs WHERE id = ?", [req.params.id]);
    res.json({ message: "Log de combustível removido" });
  });

  app.get("/api/expenses", async (req, res) => {
    const expenses = await db.all("SELECT * FROM expenses ORDER BY date DESC");
    res.json(expenses);
  });

  app.post("/api/expenses", async (req, res) => {
    const { date, category, description, amount, due_date, status } = req.body;
    await db.run(
      "INSERT INTO expenses (date, category, description, amount, due_date, status) VALUES (?, ?, ?, ?, ?, ?)",
      [date, category, description, amount, due_date, status]
    );
    res.status(201).json({ message: "Despesa adicionada" });
  });

  app.delete("/api/expenses/:id", async (req, res) => {
    await db.run("DELETE FROM expenses WHERE id = ?", [req.params.id]);
    res.json({ message: "Despesa removida" });
  });

  app.get("/api/maintenance", async (req, res) => {
    const history = await db.all("SELECT * FROM maintenance ORDER BY date DESC");
    res.json(history);
  });

  app.post("/api/insights", async (req, res) => {
    try {
      const { GoogleGenAI } = await import("@google/genai");
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const data = req.body;
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analise os seguintes dados do veículo e forneça 3 curiosidades ou dicas de manutenção em português do Brasil. 
        Dados: ${JSON.stringify(data)}
        Retorne em formato JSON: { "insights": [{ "title": "string", "description": "string" }] }`,
        config: {
          responseMimeType: "application/json"
        }
      });
      
      res.json(JSON.parse(response.text || "{}"));
    } catch (error) {
      console.error("Erro ao gerar insights:", error);
      res.status(500).json({ insights: [] });
    }
  });

  app.post("/api/maintenance", async (req, res) => {
    const { date, service_type, mileage, cost, next_service_mileage } = req.body;
    await db.run(
      "INSERT INTO maintenance (date, service_type, mileage, cost, next_service_mileage) VALUES (?, ?, ?, ?, ?)",
      [date, service_type, mileage, cost, next_service_mileage]
    );
    
    const vehicle = await db.get("SELECT odometer FROM vehicle_info WHERE id = 1");
    if (mileage > vehicle.odometer) {
      await db.run("UPDATE vehicle_info SET odometer = ? WHERE id = 1", [mileage]);
    }
    
    res.status(201).json({ message: "Manutenção adicionada" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
