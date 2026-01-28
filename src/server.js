import "dotenv/config";
import express from "express";
import scanRoute from "./routes/scan.js";
import analyzeRoute from "./routes/analyze.js";

const app = express();
app.use(express.json());

app.use("/scan", scanRoute);
app.use("/analyze", analyzeRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
