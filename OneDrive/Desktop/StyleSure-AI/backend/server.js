import express from "express";
import cors from "cors";
import uploadRoutes from "./routes/uploadRoutes.js";
import analyzeRoutes from "./routes/analyzeRoutes.js";
const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));
app.use("/upload", uploadRoutes);
app.use("/analyze", analyzeRoutes);
app.get("/", (req, res) => {
  res.json({
    message: "StyleSure AI Backend Running",
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});