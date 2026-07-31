import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT || 3000);

const EXISTING_PROPERTIES = [
  { category: "STAYS", name: "Pacific Glass House", location: "Malibu, CA", price: "$1,250 / night", desc: "A cinematic cliffside stay with heated stone floors and private beach stairs." },
  { category: "BUY", name: "Hudson Atelier Penthouse", location: "New York, NY", price: "$8,950,000", desc: "Full-floor residence with skyline terraces, gallery walls, and discreet elevator entry." },
  { category: "RENT", name: "Noe Valley Courtyard Home", location: "San Francisco, CA", price: "$12,800 / mo", desc: "Warm modern rental with a garden studio, chef kitchen, and walkable village blocks." },
  { category: "LAND", name: "Sonoma Ridge Parcel", location: "Sonoma, CA", price: "$2,400,000", desc: "Build-ready acreage with vineyard adjacency, well permits, and sunset valley views." },
];

app.post("/api/describe", (req, res) => {
  const prompt = String(req.body?.prompt || "").trim().toLowerCase();
  const category = String(req.body?.category || "").toUpperCase();

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required." });
  }

  const matches = EXISTING_PROPERTIES.filter((property) => {
    const categoryMatch = category ? property.category === category : true;
    const text = `${property.name} ${property.location} ${property.desc}`.toLowerCase();
    return categoryMatch && prompt.split(/\s+/).some((word) => word.length > 3 && text.includes(word));
  });

  const recommendedProperties = (matches.length ? matches : EXISTING_PROPERTIES.filter((property) => category ? property.category === category : true)).slice(0, 3);

  res.json({
    vibeDescription: `A curated Where.co shortlist shaped around "${req.body.prompt}" with premium broker context, availability, and next-step actions.`,
    recommendedProperties,
  });
});

async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();
