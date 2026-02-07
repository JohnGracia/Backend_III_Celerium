import mongoose from "mongoose";

const adoptionsCollection = "adoptions";

const adoptionsSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    pet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "pets",
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

export const adoptionsModel = mongoose.model(adoptionsCollection, adoptionsSchema);