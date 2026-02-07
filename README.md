# 🐾 AdoptMe API

API REST para la gestión de adopciones de mascotas.  
Proyecto final — Backend III.

---

## 🚀 Deploy Online (Render)
https://adoptme-api-1-0.onrender.com

---

## 📚 Documentación Swagger
https://adoptme-api-1-0.onrender.com/api/docs

---

## 🐳 Imagen Docker
https://hub.docker.com/r/johngracia/adoptme-api

---

## ⚙️ Ejecutar con Docker

### 1️⃣ Descargar la imagen

docker pull johngracia/adoptme-api:1.0

### 2️⃣ Ejecutar el contenedor

docker run -p 8080:8080 \
-e MONGO_URL="TU_STRING_DE_CONEXION_MONGODB_ATLAS" \
-e PORT=8080 \
johngracia/adoptme-api:1.0

Luego acceder a:

http://localhost:8080/api/users  
http://localhost:8080/api/pets  
http://localhost:8080/api/adoptions  
http://localhost:8080/api/docs  

---

## 🧪 Ejecutar Tests

npm install  
npm test

---

## 📌 Funcionalidades

- Gestión de usuarios  
- Gestión de mascotas  
- Sistema de adopciones  
- Generación de datos mock  
- Tests funcionales del módulo de adopciones  
- Documentación con Swagger  
- Dockerización del proyecto  

---

## 🧠 Tecnologías

- Node.js  
- Express  
- MongoDB + Mongoose  
- Swagger  
- Mocha + Chai + Supertest  
- Docker  
- Render (Deploy)
