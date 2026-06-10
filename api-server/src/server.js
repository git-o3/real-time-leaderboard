import http from "http";
import app from "./app.js";
import config from "./config/index.js";
import { connectDB } from "./shared/db.js";
import { connectBroker } from "./shared/broker.js";
import { initSocket } from "./shared/socket.js";

async function bootstrap() {
    try {
        console.log("🚀 Initializing Leaderboard System Infrastructure Lifecycle..");

        await connectDB();
        await connectBroker();

        const server = http.createServer(app);

        initSocket(server);

        server.listen(config.PORT, () => {
            console.log(`Server running on port ${config.PORT} in ${config.env} mode Chief 🫡`);
        });

    } catch (error) {
        console.error("Critical System Orchestration Failure:", error.message);
        process.exit(1);
    }
}

bootstrap();