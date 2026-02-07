import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions = {
    definition: {
        openapi: "3.0.1",
        info: {
            title: "AdoptMe API",
            description: "Documentación del módulo Users",
            version: "1.0.0",
        },
    },
    apis: ["./src/docs/**/*.js"],
};

export const swaggerSpecs = swaggerJSDoc(swaggerOptions);
