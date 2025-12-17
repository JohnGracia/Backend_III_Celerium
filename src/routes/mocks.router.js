import { Router } from "express";
import { generateMockUsers } from "../mocks/users.mock.js";
import { generateMockPets } from "../mocks/pets.mock.js";
import { usersModel } from "../models/users.model.js";
import { petsModel } from "../models/pets.model.js";

const router = Router();

/* =====================================
   GET /api/mocks/mockingusers
   ===================================== */
router.get("/mockingusers", (req, res) => {
    const users = generateMockUsers(50);

    res.status(200).json({
        status: "success",
        payload: users
    });
});

/* =====================================
   GET /api/mocks/mockingpets
   ===================================== */
router.get("/mockingpets", (req, res) => {
    const pets = generateMockPets(50);

    res.status(200).json({
        status: "success",
        payload: pets
    });
});

/* =====================================
   POST /api/mocks/generateData
   ===================================== */
router.post("/generateData", async (req, res) => {
    const { users = 0, pets = 0 } = req.body;

    try {
        const mockUsers = users > 0 ? generateMockUsers(users) : [];
        const mockPets = pets > 0 ? generateMockPets(pets) : [];

        if (mockUsers.length > 0) {
            await usersModel.insertMany(mockUsers);
        }

        if (mockPets.length > 0) {
            await petsModel.insertMany(mockPets);
        }

        res.status(201).json({
            status: "success",
            message: "Datos generados e insertados correctamente",
            inserted: {
                users: mockUsers.length,
                pets: mockPets.length
            }
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            error: error.message
        });
    }
});

export default router;
