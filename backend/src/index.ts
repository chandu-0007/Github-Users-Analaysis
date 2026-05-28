import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import githubRoutes from "./routers/router.github.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/github", githubRoutes);

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});