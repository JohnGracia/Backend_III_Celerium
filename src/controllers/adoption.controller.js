import { adoptionsModel } from "../models/adoptions.model.js";
import { usersModel } from "../models/users.model.js";
import { petsModel } from "../models/pets.model.js";

export const createAdoption = async (req, res) => {
    const { uid, pid } = req.params;

    try {
        const user = await usersModel.findById(uid);
        const pet = await petsModel.findById(pid);

        if (!user || !pet) {
            return res.status(404).json({ status: "error", error: "User or Pet not found" });
        }

        const adoption = await adoptionsModel.create({ user: uid, pet: pid });

        res.status(201).json({ status: "success", payload: adoption });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message });
    }
};

export const getAdoptions = async (req, res) => {
    try {
        const adoptions = await adoptionsModel.find().populate("user pet");
        res.status(200).json({ status: "success", payload: adoptions });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message });
    }
};