import Game from "../models/gameModel.js";
import { AppError } from "../../../../shared/error.js";

class GameIngestionService {
    async registerGame(data) {
        const { name, description , genre, status } = data;

        const existingGame = await Game.findOne({ name });
        if (existingGame) {
            throw new AppError("Game alread exists.", 409);
        }

        const newGame = await Game.create({
            name,
            description,
            genre,
            status
        });

        return newGame;
    }

    async update(id, data) {
        const game = await Game.findByIdAndUpdate(
            id,
            { $set: data },
            { new: true, runValidators: true }
        ).lean();

        if (!game) {
            throw new AppError("The game you are trying to update does not exist.", 404);
        }

        return game;
    }

    async remove(id) {
        const game = await Game.findById({ _id: id });

        if (!game) {
            throw new AppError("The game you are trying to delete does not exist.", 404);
        }

        await Game.deleteOne({ _id: id })

        return { message: "Game deleted successfully."}
    } 
}

export default new GameIngestionService();