import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Shared Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Real estate base properties to let Gemini choose or adapt from
const EXISTING_PROPERTIES = [
  { category: 'RENT', name: 'Brutalist Concrete Villa', location: 'Berlin, DE', price: '€4,200 / mo', desc: 'Raw texture meets expansive glass walls.' },
  { category: 'RENT', name: 'Minimalist Loft Space', location: 'Tokyo, JP', price: '¥650,000 / mo', desc: 'Sleek industrial simplicity in the heart of Shibuya.' },
  { category: 'RENT', name: 'Scandi Glass Pavilion', location: 'Oslo, NO', price: 'kr32,000 / mo', desc: 'Surrounded by quiet woods and natural light.' },
  { category: 'BUY', name: 'Monolithic Stone Estate', location: 'Milos, GR', price: '€2,400,000', desc: 'Perched on cliffs overlooking the Aegean sea.' },
  { category: 'BUY', name: 'Architectural Sanctuary', location: 'Kyoto, JP', price: '¥310,000,000', desc: 'Traditional joinery combined with modern steel.' },
  { category: 'BUY', name: 'Sable Dunes Retreat', location: 'Joshua Tree, US', price: '$1,850,000', desc: 'Solitude and starlight on desert terrain.' },
  { category: 'LAND', name: 'Coastal Plateau Parcel', location: 'Algarve, PT', price: '€850,000', desc: 'Prime south-facing ocean views.' },
  { category: 'LAND', name: 'Volcanic Edge Acreage', location: 'Reykjavík, IS', price: '€1,100,000', desc: 'Wild moss-covered plains on hot springs.' },
  { category: 'STAYS', name: 'Desert Oasis Obsidian', location: 'Nevada, US', price: '$650 / night', desc: 'Mirrored exterior reflecting deep sands.' },
  { category: 'STAYS', name: 'Clifftop Minimalist Studio', location: 'Amalfi, IT', price: '€450 / night', desc: 'Classic limestone and absolute horizon.' },
  { category: 'STAYS', name: 'Raw Timber Alpine Cabin', location: 'Vals, CH', price: 'CHF 720 / night', desc: 'Thermal bath access and private pine vistas.' },
];

app.post("/api/gemini/describe", async (req, res) => {
  try {
    const { prompt, category } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: "GEMINI_API_KEY environment variable is missing. Please check your Settings > Secrets panel." 
      });
    }

    const systemInstruction = `You are the master curation AI for "where.in", an ultra-exclusive, high-end real estate and architectural design platform.
The user is describing their dream living space, stay, or parcel of land using natural language.
Your job is to:
1. Analyze their natural language prompt and capture the core design "vibe" (e.g., minimalist, cozy, raw brutalist, coastal organic, moody industrial).
2. Write a highly poetic, premium, single-sentence summary of the match (under vibeDescription).
3. Recommend or dynamically generate exactly 3 high-end properties that match this description. You can use or adapt existing properties from our collection, or dream up completely custom ones that fit perfectly.
4. Each recommended property must have:
   - category: Must be one of: "RENT", "BUY", "LAND", "STAYS".
   - name: A sophisticated architectural name (e.g., "Obsidian Mono-Cabin", "Kyoto Moss Pavilion").
   - location: A sophisticated global location (e.g., "Reykjavík, IS", "Amalfi Coast, IT", "Gifu, JP").
   - price: A matching realistic high-end price (e.g., "€3,800 / mo" for RENT, "€1,200,000" for BUY, "$450 / night" for STAYS).
   - desc: A short design-centric description focusing on materials, light, and atmosphere.

Here are some of our known baseline properties to use as inspiration or reference:
${JSON.stringify(EXISTING_PROPERTIES)}

Return only the specified JSON object matching the response schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Match the user's dream description: "${prompt}"${category ? ` (preferred category: ${category})` : ""}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            vibeDescription: { type: Type.STRING },
            recommendedProperties: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  name: { type: Type.STRING },
                  location: { type: Type.STRING },
                  price: { type: Type.STRING },
                  desc: { type: Type.STRING },
                },
                required: ["category", "name", "location", "price", "desc"]
              }
            }
          },
          required: ["vibeDescription", "recommendedProperties"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini.");
    }

    const data = JSON.parse(text);
    res.json(data);
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze description." });
  }
});

// Vite Middleware & static fallback
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();
