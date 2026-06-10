import Score from "../models/scoreModel.js";
import { AppError } from "../../../../shared/error.js";
import { GameModuleApi } from "../../../games/publicApi.js";
import { broadcast } from "../../../../shared/socket.js";
import redis from "../../../../shared/redis.js";

const GLOBAL_LEADERBOARD = "leaderboard:global";
const GAME_LEADERBOARD = (gameId) => `leaderboard:game:${gameId}`;

class ScoreIngestionService {

    async submitScore(data) {
        const { userId, gameId, value } = data;

        const game = await GameModuleApi.findById(gameId);

        if (game.status !== "active") {
            throw new AppError("Game is not active.", 400);
        }

        const score = await Score.create({
            userId,
            gameId,
            value
        });

        // update redis sorted sets with best score only
        await redis.zadd(GLOBAL_LEADERBOARD, "GT", value, userId.toString());
        await redis.zadd(GAME_LEADERBOARD(gameId), "GT", value, userId.toString());

        // broadcast updated leaderboard to all connected clients
        const topScores = await redis.zrevrange(GLOBAL_LEADERBOARD, 0, 9, "WITHSCORES")

        broadcast("leaderboard_updated", { topScores});

        return score;
    }
}

export default new ScoreIngestionService();