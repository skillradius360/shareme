import React, { useEffect, useState } from 'react'
import {createRoomFn,joinRoomFn} from "./utils/socketfns"
import { CreateRoom,JoinRoom } from './components/CRUD'
function App() {
const [roomId,setRoomId]= useState<string>("")
const [status,setStatus] = useState<string>("")
const [name,setName] = useState<string>("")


const socket = new WebSocket("ws://localhost:8080");
useEffect(()=>{

},[])
socket.addEventListener("open", (event) => {
  if(status=="CREATE") socket.send(JSON.stringify(createRoomFn(roomId)));
  else if (status=="JOIN") socket.send(JSON.stringify(joinRoomFn(roomId,name,socket)))
});


  return (
    <div>

      <CreateRoom setRoomId={setRoomId} setStatus={setStatus}/>
      <JoinRoom setRoomId={setRoomId} setStatus={setStatus} setName={setName}/>

      </div>
  )
}



export default App