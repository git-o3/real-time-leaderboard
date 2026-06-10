import { Router } from "express";
import GameController from "./internal/controllers/gameController.js";
import { protect, restrict } from "../users/index.js";

const router = Router();

router.get("/", GameController.getGames);
router.get("/:id", GameController.getGame);

router.use(protect, restrict("admin"))

router.post("/", GameController.createGame);
router.put("/:id", GameController.updateGame);
router.delete("/:id", GameController.deleteGame);

export default router;