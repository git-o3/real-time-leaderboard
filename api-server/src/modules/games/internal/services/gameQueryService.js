import Game from "../models/gameModel.js";
import { AppError } from "../../../../shared/error.js";

class GameQueryService {

    async findAll() {
        return await Game.find()
            .select("-__v")
            .sort({ createdAt: -1 })
            .lean();
    }

    async findById(id) {
        const game = await Game.findById(id).lean();

        if (!game) {
            throw new AppError("The requested game does not exist.", 404);
        }

        return game;
    }
}

export default new GameQueryService();