import scoreQueryService from "./internal/services/scoreQueryService.js";

export const ScoreModuleApi = {
    getScoresByUser: (userId) => scoreQueryService.getScoresByUser(userId),
    getScoresByGame: (gameId) => scoreQueryService.getScoresByGame(gameId),
    getUserRank: (userId, gameId) => scoreQueryService.getUserRank(userId, gameId),
    getTopPlayers: (params) => scoreQueryService.getTopPlayers(params),
    getTopPlayersByGame: (params) => scoreQueryService.getTopPlayersByGame(params),
}