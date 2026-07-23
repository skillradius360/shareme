import React, { useEffect, useRef, useState } from "react";
import {
  createRoomFn,
  joinRoomFn,
  castRoomFn,
} from "./utils/socketfns";
import {
  CreateRoom,
  JoinRoom,
  AllCastFn,
} from "./components/CRUD/CRUD";

function App() {
  const [roomId, setRoomId] = useState("");
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const socketRef = useRef<WebSocket | null>(null);

  // Create socket once
  useEffect(() => {
    socketRef.current = new WebSocket("ws://localhost:8080");

    socketRef.current.onopen = () => {
      console.log("Connected");
    };

    socketRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("Received:", data);

      // Example:
      // setMessage(data.roomData);
    };

    socketRef.current.onclose = () => {
      console.log("Disconnected");
    };

    return () => {
      socketRef.current?.close();
    };
  }, []);

  // Send whenever state changes
  useEffect(() => {
    if (!socketRef.current) return;
    if (socketRef.current.readyState !== WebSocket.OPEN) return;

    if (status === "CREATE") {
      socketRef.current.send(
        JSON.stringify(createRoomFn(roomId))
      );
    }

    if (status === "JOIN") {
      socketRef.current.send(
        JSON.stringify(joinRoomFn(roomId, name,socketRef.current))
      );
    }

    if (status === "ALLCAST") {
      socketRef.current.send(
        JSON.stringify(castRoomFn(roomId, message))
      );
    }
  }, [status, roomId, name, message]);

  return (
    <div>
      <CreateRoom
        setRoomId={setRoomId}
        setStatus={setStatus}
      />

      <JoinRoom
        setRoomId={setRoomId}
        setStatus={setStatus}
        setName={setName}
      />

      <AllCastFn
        setStatus={setStatus}
        setRoomId={setRoomId}
        setMessage={setMessage}
      />
    </div>
  );
}

export default App;