import { Router } from "express";
import { usersModel } from "../models/users.model.js";
import { petsModel } from "../models/pets.model.js";

const router = Router();

/* ===================================================
   POST /api/adoptions/:uid/:pid
   Adopta una mascota
   =================================================== */
router.post("/:uid/:pid", async (req, res) => {
    const { uid, pid } = req.params;

    try {
        const user = await usersModel.findById(uid);
        const pet = await petsModel.findById(pid);

        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }

        if (!pet) {
            return res.status(404).json({
                status: "error",
                message: "Pet not found"
            });
        }

        if (pet.adopted) {
            return res.status(400).json({
                status: "error",
                message: "Pet already adopted"
            });
        }

        // Marcar mascota como adoptada
        pet.adopted = true;
        pet.owner = user._id;
        await pet.save();

        // Añadir mascota al usuario
        user.pets.push(pet._id);
        await user.save();

        res.status(200).json({
            status: "success",
            message: "Pet adopted successfully"
        });

    } catch (error) {
        res.status(500).json({
            status: "error",
            error: error.message
        });
    }
});

/* ===================================================
   GET /api/adoptions
   Lista todas las mascotas adoptadas
   =================================================== */
router.get("/", async (req, res) => {
    try {
        const adoptedPets = await petsModel.find({ adopted: true }).populate("owner");

        res.status(200).json({
            status: "success",
            payload: adoptedPets
        });

    } catch (error) {
        res.status(500).json({
            status: "error",
            error: error.message
        });
    }
});

/* ===================================================
   DELETE /api/adoptions/:pid
   Cancela adopción
   =================================================== */
router.delete("/:pid", async (req, res) => {
    const { pid } = req.params;

    try {
        const pet = await petsModel.findById(pid);

        if (!pet || !pet.adopted) {
            return res.status(404).json({
                status: "error",
                message: "Adoption not found"
            });
        }

        const user = await usersModel.findById(pet.owner);

        // Quitar mascota del usuario
        user.pets = user.pets.filter(p => p.toString() !== pid);
        await user.save();

        // Resetear mascota
        pet.adopted = false;
        pet.owner = null;
        await pet.save();

        res.status(200).json({
            status: "success",
            message: "Adoption cancelled"
        });

    } catch (error) {
        res.status(500).json({
            status: "error",
            error: error.message
        });
    }
});

export default router;
