import mongoose from "mongoose";

const petsCollection = "pets";

const petsSchema = new mongoose.Schema({
    name: String,
    species: String,
    age: Number,
    adopted: { type: Boolean, default: false },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        default: null
    }
});

export const petsModel = mongoose.model(petsCollection, petsSchema);
