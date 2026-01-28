import express from "express";
import fs from "fs-extra";
import { analyzeIssues } from "../services/llm.service.js";

const router = express.Router();
const CACHE_FILE = "src/storage/cache.json";

router.post("/", async (req, res) => {
  try {
    const { repo, prompt } = req.body;
    if (!repo || !prompt)
      return res.status(400).json({ error: "Repo and prompt required" });

    const cache = await fs.readJson(CACHE_FILE);
    if (!cache[repo])
      return res.status(404).json({ error: "Repo not scanned yet" });

    const analysis = await analyzeIssues(prompt, cache[repo].issues);

    res.json({ analysis });
  } catch (err) {
  console.error("LLM ERROR:", err.message);
  res.status(500).json({
    error: "LLM analysis failed",
    details: err.message
  });
}

});

export default router;
