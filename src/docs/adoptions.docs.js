/**
 * @swagger
 * tags:
 *   name: Adoptions
 *   description: API para gestionar adopciones
 */

/**
 * @swagger
 * /api/adoptions:
 *   get:
 *     summary: Obtener todas las adopciones
 *     tags: [Adoptions]
 *     responses:
 *       200:
 *         description: Lista de adopciones
 */

/**
 * @swagger
 * /api/adoptions:
 *   post:
 *     summary: Registrar adopción
 *     tags: [Adoptions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user:
 *                 type: string
 *               pet:
 *                 type: string
 *     responses:
 *       201:
 *         description: Adopción registrada
 */
