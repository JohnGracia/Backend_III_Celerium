import mongoose from "mongoose";

const usersCollection = "users";

const usersSchema = new mongoose.Schema({
    first_name: String,
    last_name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, enum: ["user", "admin"] },
    pets: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "pets"
    }]
});

export const usersModel = mongoose.model(usersCollection, usersSchema);
