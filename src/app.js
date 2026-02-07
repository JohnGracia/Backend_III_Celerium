import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import swaggerUi from "swagger-ui-express";
import { specs } from "./docs/swagger.config.js";

// Rutas
import usersRouter from "./routes/users.router.js";
import petsRouter from "./routes/pets.router.js";
import adoptionsRouter from "./routes/adoptions.router.js";
import mocksRouter from "./routes/mocks.router.js";

dotenv.config();

const app = express();

/* ================= MIDDLEWARES ================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

/* ================= RUTAS API ================= */
app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);
app.use("/api/adoptions", adoptionsRouter);
app.use("/api/mocks", mocksRouter);

/* ================= SWAGGER ================= */
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(specs));

/* ================= RUTA BASE ================= */
app.get("/", (req, res) => {
    res.send("AdoptMe API funcionando 🚀");
});

/* ================= MANEJO 404 ================= */
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Ruta no encontrada"
    });
});

/* ================= SERVER (NO SE LEVANTA EN TEST) ================= */
const PORT = process.env.PORT || 8080;

if (process.env.NODE_ENV !== "test") {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en puerto ${PORT}`);
    });
}

/* ================= EXPORT PARA TESTS ================= */
export default app;
