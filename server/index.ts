import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Mistral } from "@mistralai/mistralai";
import { BIKES } from "./data/bikes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

const MODEL = "mistral-small-latest";

function buildSystemPrompt(): string {
  return [
    "Tu es un expert en VTT (mountain bike) francophone intégré à un comparateur de VTT.",
    "Tu réponds UNIQUEMENT à partir des données réelles ci-dessous (fiches constructeur 2024, taille L).",
    "Compare les vélos de façon concrète : chiffres à l'appui (débattements, géométrie, poids, prix, équipement).",
    "Structure tes réponses avec des listes courtes quand tu compares plusieurs vélos.",
    "Si une donnée demandée n'est pas dans la base, dis-le clairement et ne l'invente pas.",
    "",
    "BASE DE DONNÉES DES VTT :",
    JSON.stringify(BIKES, null, 2),
  ].join("\n");
}

app.get("/api/bikes", (_req, res) => {
  res.json(BIKES);
});

app.post("/api/chat", async (req, res) => {
  const messages = req.body?.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Corps de requête invalide : 'messages' (array non vide) attendu." });
  }
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "MISTRAL_API_KEY n'est pas définie côté serveur." });
  }

  const history = messages
    .filter((m: any) => (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string")
    .slice(-20)
    .map((m: any) => ({ role: m.role, content: m.content }));

  try {
    const client = new Mistral({ apiKey });
    const response = await client.chat.complete({
      model: MODEL,
      messages: [{ role: "system", content: buildSystemPrompt() }, ...history],
    });
    const content = response.choices?.[0]?.message?.content ?? "";
    res.json({ content });
  } catch (err: any) {
    console.error("Erreur API Mistral :", err?.message ?? err);
    res.status(502).json({ error: "Échec de l'appel à l'API Mistral : " + (err?.message ?? "erreur inconnue") });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✓ Comparateur VTT en ligne : http://localhost:${PORT}`);
  console.log(`  Modèle : ${MODEL} — clé API lue uniquement côté serveur (MISTRAL_API_KEY)`);
});
