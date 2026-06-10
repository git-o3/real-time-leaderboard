import Score from "../models/scoreModel.js";
import { AppError } from "../../../../shared/error.js";
import redis from "../../../../shared/redis.js";

const GLOBAL_LEADERBOARD = "leaderboard:global";
const GAME_LEADERBOARD = (gameId) => `leaderboard:game:${gameId}`;

class ScoreQueryService {

    async getScoresByUser(userId) {
        const scores = await Score.find({ userId })
            .sort({ createdAt: -1 })
            .lean();

        return scores;
    }

    async getScoresByGame(gameId) {
        const scores = await Score.find({ gameId })
            .sort({ value: -1 })
            .lean();

        return scores;

    }

    async getUserRank(userId, gameId) {
        if (gameId) {
            const rank = await redis.zrevrank(GAME_LEADERBOARD(gameId), userId.toString());
            const score = await redis.zscore(GAME_LEADERBOARD(gameId), userId.toString());

            if (rank === null) {
                throw new AppError("User has no score for this game.", 404);
            }

            return { rank: rank +1, score: parseFloat(score) };
        }

        const rank = await redis.zrevrank(GLOBAL_LEADERBOARD, userId.toString());
        const score = await redis.zscore(GLOBAL_LEADERBOARD, userId.toString());

        if (rank === null) {
            throw new AppError("User has no score on the global leaderboard.", 404);
        }

        return { rank: rank + 1, score: parseFloat(score) };

    }

   
}

export default new ScoreQueryService();