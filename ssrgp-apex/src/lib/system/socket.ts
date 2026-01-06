import { Server as SocketIOServer } from "socket.io";
import { Server as HTTPServer } from "http";

class QuantumLinkServer {
    private static instance: QuantumLinkServer;
    private io: SocketIOServer | null = null;

    public static getInstance(): QuantumLinkServer {
        if (!QuantumLinkServer.instance) {
            QuantumLinkServer.instance = new QuantumLinkServer();
        }
        return QuantumLinkServer.instance;
    }

    public init(server: HTTPServer) {
        if (this.io) return;

        this.io = new SocketIOServer(server, {
            path: "/api/socket",
            addTrailingSlash: false,
            cors: {
                origin: "*",
                methods: ["GET", "POST"],
            },
        });

        this.io.on("connection", (socket) => {
            console.log(`>>> eCy GRID LINK: Node ${socket.id} connected`);

            socket.on("command", (cmd) => {
                // Broadcast command to all connected terminals (Web and Local)
                this.io?.emit("command_exec", cmd);
            });

            socket.on("log", (data) => {
                // Broadcast log data to all connected viewers
                this.io?.emit("log_pulse", data);
            });

            socket.on("disconnect", () => {
                console.log(`>>> eCy GRID LINK: Node ${socket.id} disconnected`);
            });
        });
    }

    public broadcastLog(message: string) {
        this.io?.emit("log_pulse", message);
    }

    public broadcastCommand(command: string) {
        this.io?.emit("command_exec", command);
    }
}

export const quantumLink = QuantumLinkServer.getInstance();
