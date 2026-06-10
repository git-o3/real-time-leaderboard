import scoreIngestionService from "../services/scoreIngestionService.js";
import scoreQueryService from "../services/scoreQueryService.js";
import leaderboardQueryService from "../services/leaderboardQueryService.js";
import reportsQueryService from "../services/reportsQueryService.js";
import { asyncHandler } from "../../../../shared/error.js";

class ScoreController {

    submitScore = asyncHandler(async (req, res) => {
        const score = await scoreIngestionService.submitScore({
            ...req.body,
            userId: req.user._id
        });

        return res.status(201).json({
            status: "success",
            data: score
        });
    });

    getMyScores = asyncHandler(async (req, res) => {
        const scores = await scoreQueryService.getScoresByUser(req.user._id);

        return res.status(200).json({
            status: "success",
            data: scores
        });
    });

    getGameScores = asyncHandler(async (req, res) => {
        const scores = await scoreQueryService.getScoresByGame(req.params.gameId);

        return res.status(200).json({
            status: "success",
            data: scores
        });
    });

    getMyRank = asyncHandler(async (req, res) => {
        const { gameId } = req.query;

        const rank = await scoreQueryService.getUserRank(req.user._id, gameId);

        return res.status(200).json({
            status: "success",
            data: rank
        });
    });

     getTopPlayers = asyncHandler(async (req, res) => {
        const { startDate, endDate, limit } = req.query;

        const topPlayers = await reportsQueryService.getTopPlayers({
            startDate,
            endDate,
            limit
        });

        return res.status(200).json({
            status: "success",
            data: topPlayers
        });
    });

    getTopPlayersByGame = asyncHandler(async (req, res) => {
        const { gameId } = req.params;
        const { startDate, endDate, limit } = req.query;

        const topPlayers = await reportsQueryService.getTopPlayersByGame({
            gameId,
            startDate,
            endDate,
            limit
        });

        return res.status(200).json({
            status: "success",
            data: topPlayers
        });
    });

    getGlobalLeaderboard = asyncHandler(async (req, res) => {
        const limit = parseInt(req.query.limit) || 10;

        const leaderboard = await leaderboardQueryService.getGlobalLeaderboard(limit);

        return res.status(200).json({
            status: "success",
            data: leaderboard
        });
    });

    getGameLeaderboard = asyncHandler(async (req, res) => {
        const { gameId } = req.params;
        const limit = parseInt(req.query.limit) || 10;

        const leaderboard = await leaderboardQueryService.getGameLeaderboard(gameId, limit);

        return res.status(200).json({
            status: "success",
            data: leaderboard
        });
    });

}

export default new ScoreController();