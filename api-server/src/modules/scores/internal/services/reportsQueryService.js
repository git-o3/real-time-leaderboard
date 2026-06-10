import Score from "../models/scoreModel.js";
import { AppError } from "../../../../shared/error.js";

class ReportsQueryService {

    async getTopPlayers({ startDate, endDate, limit = 10 }) {
        if (!startDate || !endDate) {
            throw new AppError("startDate and endData are required.", 400);
        }

        const topPlayers = await Score.aggregate([
            {
                $match: {
                    createdAt: {
                        $gte: new Date(startDate),
                        $lte: new Date(endDate)
                    }
                }
            },
            {
                $group: {
                    _id: "$userId",
                    bestScore: { $max: "$value" },
                    totalGames: { $sum: 1 }
                }
            },
            {
                $sort: { bestScore: -1 }
            },
            {
                $limit: parseInt(limit)
            }
        ]);

        return topPlayers;
    } 

    async getTopPlayersByGame({ gameId, startDate, endDate, limit = 10 }) {
        if (!startDate || !endDate) {
            throw new AppError("startDate and endDate are required.", 400);
        }

        const topPlayers = await Score.aggregate([
            {
                $match: {
                    gameId: gameId,
                    createdAt: {
                        $gte: new Date(startDate),
                        $lte: new Date(endDate)
                    }
                }
            },
            {
                $group: {
                    _id: "$userId",
                    bestScore: { $max: "$value" },
                    totalGames: { $sum: 1 }
                }
            },
            {
                $sort: { bestScore: -1 }
            },
            {
                $limit: parseInt(limit)
            }
        ]);

        return topPlayers
    }
}

export default new ReportsQueryService();