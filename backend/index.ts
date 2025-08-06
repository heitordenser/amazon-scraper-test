import express from "express";
import axios from "axios";
import { JSDOM } from "jsdom";

const app = express();
const PORT = 3000;

// Enable CORS for development
app.use((_req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

/**
 * GET /api/scrape?keyword=yourKeyword
 * Scrapes the first page of Amazon search results and returns JSON.
 */
app.get("/api/scrape", async (req, res) => {
  const keyword = req.query.keyword;
  if (!keyword || typeof keyword !== "string") {
    return res.status(400).json({ error: "Keyword is required." });
  }

  const searchUrl = `https://www.amazon.com/s?k=${encodeURIComponent(keyword)}`;

  try {
    const response = await axios.get(searchUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const dom = new JSDOM(response.data);
    const document = dom.window.document;
    const items = [...document.querySelectorAll(".s-result-item")];

    const results = items.map(item => {
      const title = item.querySelector("h2 a span")?.textContent?.trim() ?? null;
      const rating = item.querySelector("[aria-label*='out of 5 stars']")?.getAttribute("aria-label") ?? null;
      const reviews = item.querySelector(".s-link-style .s-underline-text")?.textContent?.trim() ?? null;
      const image = (item.querySelector("img") as HTMLImageElement | null)?.src ?? null;

      return { title, rating, reviews, image };
    }).filter(p => p.title);

    res.json(results);
  } catch (err) {
    console.error("Scraping failed:", err);
    res.status(500).json({ error: "Failed to scrape Amazon." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});