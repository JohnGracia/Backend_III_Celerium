import { Router } from "express";
import { usersModel } from "../models/users.model.js";

const router = Router();

router.get("/", async (req, res) => {
    try {
        const users = await usersModel.find();
        res.status(200).json({
            status: "success",
            payload: users
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            error: error.message
        });
    }
});

export default router;
