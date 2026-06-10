import express from "express";
import { AppError, errorHandler } from "./shared/error.js";
import { authRouter } from "./modules/users/index.js";
import { gameRouter } from "./modules/games/index.js";
import { scoreRouter } from "./modules/scores/index.js";

const app = express();

app.use(express.json());

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/games", gameRouter);
app.use("/api/v1/scores", scoreRouter);

app.all(/(.*)/, (req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server.`, 404));
});

app.use(errorHandler);

export default app;