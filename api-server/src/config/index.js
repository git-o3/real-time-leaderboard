import { config } from "dotenv";

config();

const {
    PORT = 8081,
    NODE_ENV,
    MONGO_URI,
    JWT_SECRET,
    REDIS_HOST = "127.0.0.1",
    REDIS_PORT = 6379,
    MESSAGE_BROKER_URL
} = process.env;

export default {
    PORT: parseInt(PORT, 10),
    env: NODE_ENV,
    MONGO_URI,
    JWT_SECRET,
    msgBrokerURL: MESSAGE_BROKER_URL,
    redis: {
        host: REDIS_HOST,
        port: parseInt(REDIS_PORT, 10)
    }
};