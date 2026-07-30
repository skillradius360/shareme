import WebSocket, { WebSocketServer } from "ws";
import express from "express";
import http from "http";

import { broadcast, createRoom, joinRoom ,roomObj} from "./controllers/rooms.js"
const app = express();
const server = http.createServer(app);

app.get("/", (req, res) => {
  res.send("Server is running");
});
const wss = new WebSocketServer({ server });

wss.on("connection", function connection(ws: WebSocket) {
  console.log("Client connected")

  ws.on("error", console.error);

  ws.on("message", function message(data) {
    const text = JSON.parse(data.toString());

    if (text.state === "CREATE") {
      createRoom(text.roomId,  ws);
      console.log(roomObj)

    }

    if (text.state === "JOIN") {
      joinRoom(text.roomId,text.name, ws);
      // broadcast(text.roomId,text.message);

      console.log(roomObj)
    }

    if (text.state === "ALLCAST") {
      broadcast(text.roomId,text.message);
      console.log(roomObj)
    }

  });
});

server.listen(8080, () => {
  console.log("Listening to socket port 8080");
});