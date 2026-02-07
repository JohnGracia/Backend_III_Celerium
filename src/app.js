import express from "express";
import dotenv from "dotenv";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

import { connectDB } from "./config/db.js";

import usersRouter from "./routes/users.router.js";
import petsRouter from "./routes/pets.router.js";
import mocksRouter from "./routes/mocks.router.js";
import adoptionRouter from "./routes/adoption.router.js";

dotenv.config();

const app = express();

/* ================= CONFIG EXTRA (IMPORTANTE EN RENDER) ================= */
app.set("trust proxy", 1);

/* ================= MIDDLEWARES ================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= SWAGGER ================= */
const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "AdoptMe API",
            version: "1.0.0",
            description: "Documentación completa del proyecto AdoptMe"
        },
        servers: [
            {
                url: "https://adoptme-api-1-0.onrender.com",
                description: "Servidor en producción"
            },
            {
                url: "http://localhost:8080",
                description: "Servidor local"
            }
        ]
    },
    apis: ["./src/docs/*.js"]
};

const specs = swaggerJsdoc(swaggerOptions);

/* 🔥 Swagger bajo /api/docs (esto evita pantalla blanca en Render) */
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(specs, { explorer: true }));

/* ================= ROUTES ================= */
app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);
app.use("/api/mocks", mocksRouter);
app.use("/api/adoptions", adoptionRouter);

/* ================= SERVER ================= */
const PORT = process.env.PORT || 8080;

/* ⚠️ Evita levantar servidor durante tests */
if (process.env.NODE_ENV !== "test") {
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
        connectDB();
    });
}

/* ================= EXPORT FOR TESTS ================= */
export default app;