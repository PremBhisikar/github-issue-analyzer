import express from "express";
import fs from "fs-extra";
import { fetchIssues } from "../services/github.service.js";

const router = express.Router();
const CACHE_FILE = "src/storage/cache.json";

router.post("/", async (req, res) => {
  try {
    const { repo } = req.body;
    if (!repo) return res.status(400).json({ error: "Repo required" });

    const issues = await fetchIssues(repo);
    const cache = await fs.readJson(CACHE_FILE);

    cache[repo] = {
      issues,
      scanned_at: new Date().toISOString(),
    };

    await fs.writeJson(CACHE_FILE, cache, { spaces: 2 });

    res.json({
      repo,
      issues_fetched: issues.length,
      cached_successfully: true,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
