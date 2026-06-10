import { Router } from "express";
import ScoreController from "./internal/controllers/scoreController.js";
import { protect, restrict } from "../users/index.js";

const router = Router();

router.use(protect);

router.post("/", ScoreController.submitScore);
router.get("/my", ScoreController.getMyScores);
router.get("/my/rank", ScoreController.getMyRank);
router.get("/leaderboard/global", ScoreController.getGlobalLeaderboard);
router.get("/leaderboard/game/:gameId", ScoreController.getGameLeaderboard);

router.use(restrict("admin"));
router.get("/game/:gameId", ScoreController.getGameScores);
router.get("/reports/top-players", ScoreController.getTopPlayers);
router.get("/reports/top-players/game/:gameId", ScoreController.getTopPlayersByGame);

export default router;
