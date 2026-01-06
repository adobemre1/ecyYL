const { Server } = require("socket.io");
const http = require("http");

const PORT = 3001;
const server = http.createServer();
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

console.log(">>> eCy HYPER-VELOCITY BUS ONLINE [PORT 3001] <<<");

io.on("connection", (socket) => {
    console.log(`[CONNECTED] Node: ${socket.id}`);

    socket.on("command", (cmd) => {
        console.log(`[CMD] ${cmd}`);
        socket.broadcast.emit("exec", cmd);
    });

    socket.on("output", (data) => {
        socket.broadcast.emit("log", data);
    });

    socket.on("disconnect", () => {
        console.log(`[DISCONNECTED] Node: ${socket.id}`);
    });
});

server.listen(PORT);
