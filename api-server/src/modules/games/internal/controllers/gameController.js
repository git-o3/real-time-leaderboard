import gameIngestionService from "../services/gameIngestionService.js";
import gameQueryService from "../services/gameQueryService.js";
import { asyncHandler } from "../../../../shared/error.js";

class GameController {

    createGame = asyncHandler(async (req, res) => {
        const newGame = await gameIngestionService.registerGame(req.body);

        return res.status(201).json({
            status: "success",
            data: newGame
        });
    });

    getGames = asyncHandler(async (req, res) => {
        const game = await gameQueryService.findAll()
        
        return res.status(200).json({
            success: true,
            data: game
        });
    });

    getGame = asyncHandler(async (req, res) => {
        const {id} = req.params;

        const game = await gameQueryService.findById(id);

        return res.status(200).json({
            success: true,
            data: game
        });
    });

    updateGame = asyncHandler(async (req, res) => {
        const { id } = res.params;

        const updatedGame = await gameIngestionService.update(id, req.body);

        return res.status(200).json({
            success: true,
            data: updatedGame
        });
    });

    deleteGame = asyncHandler(async (req, res) => {
        const { id } = req.params;

        await gameIngestionService.remove(id);

        return res.status(200).json({
            success: true,
            message: "Game deleted successfully."
        });
    });

}

export default new GameController();