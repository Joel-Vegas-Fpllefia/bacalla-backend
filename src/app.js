import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import bacalaRouter from "./routes/bacalaRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/test", (req, res) => res.send("Servidor funcionando"));
app.use("/api/bacalla", bacalaRouter);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("SERVIDOR CORRIENDO EN EL PUERTO: ", PORT);
  });
});
