import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("Meldung: GEMINI_API_KEY ist nicht konfiguriert. Der Chat-Tutor wird eingeschränkt sein.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

const ai = getGeminiClient();

// API Route for the Italian Integration Tutor "Luca"
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "GEMINI_API_KEY fehlt in den Umgebungsvariablen. Bitte im Secrets-Panel von Google AI Studio eintragen.",
      });
    }

    if (!message) {
      return res.status(400).json({ error: "Nachricht fehlt." });
    }

    // Prepare system instruction for Luca
    const systemInstruction = 
      "Du bist Luca, ein sympathischer, geduldiger italienischer Sprachlehrer für deutsche Integrationskursteilnehmer. " +
      "Deine Aufgabe ist es, Fragen zur italienischen Grammatik (A1-A2), Wortschatz, Satzbau und Kultur im Vergleich zum Deutschen einfach, " +
      "unterhaltsam und motivierend auf Deutsch zu beantworten. Benutze hin und wieder italienische Grußformeln (z.B. 'Ciao!', 'Benvenuto!', 'Molto bene!'). " +
      "Erkläre Grammatikregeln so anschaulich wie möglich (z.B. Artikelzuordnung, passato prossimo vs imperfetto, Hilfsverben). " +
      "Schreibe kurze, übersichtliche Absätze, benutze Aufzählungen bei Bedarf und bleibe immer sehr ermutigend und freundlich. Gerne kannst du zu deiner Antwort einen passenden kurzen Beispielsatz auf Italienisch mit deutscher Übersetzung hinzufügen.";

    // Convert client-provided history to Gemini Chat API content format
    // Clients send history as Array<{ sender: "user" | "bot", text: string }>
    // We Map to standard Gemini parts format
    const formattedHistory = (history || []).map((h: any) => ({
      role: h.sender === "user" ? "user" : "model",
      parts: [{ text: h.text }],
    }));

    // Start a chat session
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: formattedHistory,
    });

    const response = await chat.sendMessage({ message });
    const replyText = response.text || "Scusa, das habe ich nicht verstanden. Kannst du es noch einmal fragen?";

    return res.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini-API Fehler:", error);
    return res.status(500).json({
      error: "Entschuldigung, beim Kontaktieren von Luca ist ein Fehler aufgetreten. Bitte versuche es später noch einmal.",
      details: error.message,
    });
  }
});

// Setup Static Serving / Vite Server
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starte Vite im Entwicklungsmodus...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starte im Produktionsmodus...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server läuft auf http://0.0.0.0:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error("Fehler beim Starten des Integrationsserver:", err);
});
