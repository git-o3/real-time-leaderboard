import mongoose from "mongoose";

const Schema = mongoose.Schema;

const scoreSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        required: true
    },
    gameId: {
        type: Schema.Types.ObjectId,
        required: true
    },
    value: {
        type: Number,
        required: true,
        min: 0
    }

}, { timestamps: true });

scoreSchema.index({ userId: 1, gameId: 1 }); // for looking up a user score in a specific G
scoreSchema.index({ gameId: 1, value: -1 }); // for leaderboard queries from MongoDB
scoreSchema.index({ createdAt: -1 }); // for reports filtering by period

const Score = mongoose.model("Score", scoreSchema);

export default Score;