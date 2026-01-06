const { io } = require("socket.io-client");
const { spawn } = require("child_process");
const readline = require("readline");

const socket = io("http://localhost:3001");
const shell = spawn("powershell.exe", ["-NoLogo", "-NoExit"]);

console.log("\x1b[36m>>> eCy HYPER-VELOCITY BRIDGE ONLINE <<<\x1b[0m");

// 1. Handle Remote Commands from Web
socket.on("exec", (cmd) => {
    console.log(`\x1b[33m> REMOTE_EXEC: ${cmd}\x1b[0m`);
    shell.stdin.write(`${cmd}\n`);
});

// 2. Transmit Shell Output to Web
shell.stdout.on("data", (data) => {
    const output = data.toString();
    process.stdout.write(output);
    socket.emit("output", output);
});

shell.stderr.on("data", (data) => {
    const output = `ERROR: ${data.toString()}`;
    process.stderr.write(output);
    socket.emit("output", output);
});

// 3. Handle Local Input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "\x1b[32meCy@GRID:~$ \x1b[0m"
});

rl.prompt();

rl.on("line", (line) => {
    if (line.trim()) {
        socket.emit("command", line);
        shell.stdin.write(`${line}\n`);
    }
    rl.prompt();
});
