import { Router } from "express";
import { petsModel } from "../models/pets.model.js";

const router = Router();

router.get("/", async (req, res) => {
    try {
        const pets = await petsModel.find();
        res.status(200).json({
            status: "success",
            payload: pets
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            error: error.message
        });
    }
});

export default router;
