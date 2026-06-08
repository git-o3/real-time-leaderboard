import { WebSocketServer } from "ws";

let wss = null;

export function initSocket(server) {
    wss = new WebSocketServer({ server });

    wss.on("connection", (ws) => {
        console.log("New WebSocket connection established. Chief 🫡");

        ws.on("close", () => {
            console.log("WebSocket connection closed. Chief 🫡");
        });
    });

    console.log("WebSocket server initialized.");
}

export function broadcast(event, data) {
    if (!was) {
        console.warn("WebSocket server not initialized. Chief 🫡")
        return;
    }

    const message = JSON.stringify({ event, data })

    wss.clients.forEach((client) => {
        if (client.readyState === 1) {
            client.send(message);
        }
    });
}