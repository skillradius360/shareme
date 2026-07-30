import { useEffect, useRef, useState } from "react";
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
  const [incoming, setIncoming] = useState<{ broadData?: string } | null>(null);
  const [socketReady, setSocketReady] = useState(false);

  const socketRef = useRef<WebSocket | null>(null);

  // Create socket once
  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");
    socketRef.current = socket;
    
    socket.onopen = () => {
      setSocketReady(true);
      console.log("Connected");
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setIncoming(data);
      console.log("Received:", data);
    };

    socket.onclose = () => {
      setSocketReady(false);
      console.log("Disconnected");
    };

    return () => {
      socket.close();
    };
  }, []);
  
  useEffect(() => {
    if (!socketReady || !socketRef.current) return;
    if (socketRef.current.readyState !== WebSocket.OPEN) return;
  
    if (status === "CREATE") {
      socketRef.current.send(
        JSON.stringify(createRoomFn(roomId))
      );
    }

    if (status === "JOIN") {
      socketRef.current.send(
        JSON.stringify(joinRoomFn(roomId, name))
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
        incoming={incoming}
      />

      <div>
        <h2>BROADCASTED MESSAGE</h2>
        <pre>{incoming?.broadData ?? "No message received yet"}</pre>
      </div>
    </div>
  );
}

export default App;
