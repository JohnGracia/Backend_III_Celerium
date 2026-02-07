import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "AdoptMe API",
            version: "1.0.0",
            description: "Documentación completa de la API AdoptMe"
        }
    },
    apis: ["./src/docs/*.js"] 
};

export const specs = swaggerJsdoc(swaggerOptions);
