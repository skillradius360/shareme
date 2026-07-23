import { useEffect, useState } from "react"
import { Editor } from "../../utils/Editor"

function CreateRoom({setStatus,setRoomId}){
  const [text,setText] = useState("")


  return (
    <div>
        <h2>CREATE ROOM</h2>
      <form onSubmit={
        (e)=>{e.preventDefault()
          setRoomId(text)
          setStatus("CREATE")}
      }>
        <input type="text" onChange={(e)=>setText(e.target.value)}/>
        <button type='submit'>create</button></form>
    </div>
  )
}


function JoinRoom({setStatus,setRoomId,setName}){
    const [text,setText] = useState<string>("")
    const [name,setNames] = useState<string>("")

  return (
      <div>
        <h2>JOIN ROOM </h2>
      <form onSubmit={
        (e)=>{e.preventDefault()
          setRoomId(text)
          setName(name)
          setStatus("JOIN")}
      }>
        <input type="text" onChange={(e)=>setText(e.target.value)}/>
        <input type="text" onChange={(e)=>setNames(e.target.value)}/>

        <button type='submit'>create</button></form>
    </div>
  )
}
function AllCastFn({ setStatus, setRoomId, setMessage ,datas}) {
  const [room, setRoom] = useState("");
  const [data, setData] = useState("");



  useEffect(()=>{
          setRoomId(room);
          setMessage(data);
          setStatus("ALLCAST");
  },[data,setData])


  return (
    <div>
      <h2>WRITE TO ROOM</h2>

        <input
          type="text"
          onChange={(e) => setRoom(e.target.value)}
          placeholder="Room ID"
        />

        <Editor data={data} setData={setData} />


    </div>
  );
}




export {CreateRoom,JoinRoom,AllCastFn}