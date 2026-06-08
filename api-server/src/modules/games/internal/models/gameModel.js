import mongoose from "mongoose";

const Schema = mongoose.Schema;

const gameSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    description : {
        type: String,
        trim: true
    },
    genre: {
        type: String,
        enum: ["sports", "puzzle", "action", "strategy", "arcade"],
        required: true
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    },

}, { timestamps: true });

const Game = mongoose.model("Game", gameSchema);

export default Game;