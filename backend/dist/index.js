import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: 8000 });
const clients = new Set();
wss.on("connection", (socket) => {
    console.log("Client connected");
    clients.add(socket);
    socket.on("message", (data) => {
        const parsed = JSON.parse(data.toString());
        if (parsed.type === "chat") {
            const message = parsed.payload.message;
            clients.forEach((client) => {
                client.send(message);
            });
        }
    });
    socket.on("close", () => {
        clients.delete(socket);
    });
});
//# sourceMappingURL=index.js.map