import redis from "../../../../shared/redis.js";


const GLOBAL_LEADERBOARD = "leaderboard:global";
const GAME_LEADERBOARD = (gameId) => `leaderboard:game:${gameId}`;


class LeaderboardQueryService {

    async getGlobalLeaderboard(limit = 10) {
        const results = await redis.zrevrange(GLOBAL_LEADERBOARD, 0, limit - 1, "WITHSCORES");
        
        return this.formatLeaderboard(results);
    }

     async getGameLeaderboard(gameId, limit = 10) {
        const results = await redis.zrevrange(GAME_LEADERBOARD(gameId), 0, limit -1, "WITHSCORES");

        return this.formatLeaderboard(results);
    }

    formatLeaderboard(results) {
        const leaderboard = [];
        for (let i =0; i < results.length; i += 2) {
            leaderboard.push({
                userId: results[i],
                score: parseFloat(results[i + 1]),
                rank: i / 2 + 1
            });
        }

        return leaderboard;
    }

}

export default new LeaderboardQueryService();
 

   