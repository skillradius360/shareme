import WebSocket from "ws";
import { uuid } from "uuidv4";

interface User  {
      userId?: string,
      name?: string;
      wsObj?: WebSocket;
    
  };

  interface mainRoomSchema{
    user:User[],
    roomData:string
  }
interface RoomStruct{
  [roomId:string]:mainRoomSchema
}

export const roomObj: RoomStruct = {};

export function createRoom(roomId: string,socket: WebSocket
) {
  roomObj[roomId] = {
    user:[],
    roomData:""
  };

}

export function joinRoom(roomId: string,name: string,socket: WebSocket) {

  if (!roomObj[roomId]) {
    throw new Error("Room not found");
  }

const isPresent = roomObj[roomId].user.filter((data)=>data.name==name)
console.log(isPresent)
if(isPresent && isPresent.length>0) {
  console.log("User already present")
  return
}

roomObj[roomId].user.push({
  userId: uuid(),
  name:name,
  wsObj: socket,
});

roomObj[roomId]?.user.map((data)=>{
      data.wsObj?.send(JSON.stringify({"broadData":roomObj[roomId]?.roomData}))
    })

}

export function broadcast(roomId:string,message:string){
  if(!message) throw new Error("message not passed")

try {
    roomObj[roomId]?.user.map((data)=>{
      data.wsObj?.send(JSON.stringify({"broadData":message.toString()}))
    })
    roomObj[roomId]!.roomData=message
} catch (error) {
  console.error(error)
}
}
