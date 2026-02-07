import mongoose from "mongoose";
import supertest from "supertest";
import { expect } from "chai";
import app from "../src/app.js";
import { usersModel } from "../src/models/users.model.js";
import { petsModel } from "../src/models/pets.model.js";

const request = supertest(app);

let testUser;
let testPet;

describe("🐾 ADOPTION ROUTER FUNCTIONAL TESTS", () => {

    before(async () => {
        await mongoose.connect(process.env.MONGO_URL);
    });

    beforeEach(async () => {
        await usersModel.deleteMany({});
        await petsModel.deleteMany({});

        testUser = await usersModel.create({
            first_name: "Test",
            last_name: "User",
            email: "test@test.com",
            password: "123",
            role: "user"
        });

        testPet = await petsModel.create({
            name: "Firulais",
            species: "Dog",
            age: 3,
            adopted: false
        });
    });

    after(async () => {
        await mongoose.connection.close();
    });

    /* ================= ADOPT PET ================= */

    it("POST /api/adoptions/:uid/:pid → should adopt a pet", async () => {
        const res = await request.post(`/api/adoptions/${testUser._id}/${testPet._id}`);

        expect(res.status).to.equal(200);
        expect(res.body.status).to.equal("success");
    });

    it("Should fail if user does not exist", async () => {
        const fakeUserId = new mongoose.Types.ObjectId();
        const res = await request.post(`/api/adoptions/${fakeUserId}/${testPet._id}`);

        expect(res.status).to.equal(404);
    });

    it("Should fail if pet does not exist", async () => {
        const fakePetId = new mongoose.Types.ObjectId();
        const res = await request.post(`/api/adoptions/${testUser._id}/${fakePetId}`);

        expect(res.status).to.equal(404);
    });

    it("Should fail if pet already adopted", async () => {
        await request.post(`/api/adoptions/${testUser._id}/${testPet._id}`);
        const res = await request.post(`/api/adoptions/${testUser._id}/${testPet._id}`);

        expect(res.status).to.equal(400);
    });

    /* ================= GET ADOPTIONS ================= */

    it("GET /api/adoptions → should return adopted pets", async () => {
        await request.post(`/api/adoptions/${testUser._id}/${testPet._id}`);
        const res = await request.get("/api/adoptions");

        expect(res.status).to.equal(200);
        expect(res.body.payload).to.be.an("array");
    });

    /* ================= CANCEL ADOPTION ================= */

    it("DELETE /api/adoptions/:pid → should cancel adoption", async () => {
        await request.post(`/api/adoptions/${testUser._id}/${testPet._id}`);
        const res = await request.delete(`/api/adoptions/${testPet._id}`);

        expect(res.status).to.equal(200);
        expect(res.body.message).to.equal("Adoption cancelled");
    });

});
