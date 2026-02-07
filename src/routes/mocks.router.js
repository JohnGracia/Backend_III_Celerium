import { Router } from "express";
import { generateMockUsers } from "../mocks/users.mock.js";
import { generateMockPets } from "../mocks/pets.mock.js";
import { usersModel } from "../models/users.model.js";
import { petsModel } from "../models/pets.model.js";

const router = Router();

/* ===================================================
   GET /api/mocks/mockingusers?qty=50
   =================================================== */
router.get("/mockingusers", (req, res) => {
    const qty = parseInt(req.query.qty) || 10;

    const users = generateMockUsers(qty);

    res.status(200).json({
        status: "success",
        quantity: qty,
        payload: users
    });
});

/* ===================================================
   GET /api/mocks/mockingpets?qty=50
   =================================================== */
router.get("/mockingpets", (req, res) => {
    const qty = parseInt(req.query.qty) || 10;

    const pets = generateMockPets(qty);

    res.status(200).json({
        status: "success",
        quantity: qty,
        payload: pets
    });
});

/* ===================================================
   POST /api/mocks/generateData?users=5&pets=3
   Inserta datos reales en MongoDB
   =================================================== */
router.post("/generateData", async (req, res) => {
    const usersQty = parseInt(req.query.users) || 0;
    const petsQty = parseInt(req.query.pets) || 0;

    try {
        const mockUsers = usersQty > 0 ? generateMockUsers(usersQty) : [];
        const mockPets = petsQty > 0 ? generateMockPets(petsQty) : [];

        if (mockUsers.length) await usersModel.insertMany(mockUsers);
        if (mockPets.length) await petsModel.insertMany(mockPets);

        res.status(201).json({
            status: "success",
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
