import { useEffect, useState, type Dispatch, type SetStateAction } from "react"

type TextSetter = Dispatch<SetStateAction<string>>;

type CreateRoomProps = {
  setStatus: TextSetter;
  setRoomId: TextSetter;
};

type JoinRoomProps = CreateRoomProps & {
  setName: TextSetter;
};

type AllCastFnProps = CreateRoomProps & {
  setMessage: TextSetter;
};

function CreateRoom({setStatus,setRoomId}: CreateRoomProps){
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


function JoinRoom({setStatus,setRoomId,setName}: JoinRoomProps){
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
function AllCastFn({ setStatus, setRoomId, setMessage,incoming}) {
  const [room, setRoom] = useState("");
  const [data, setData] = useState("");



  useEffect(()=>{
          setRoomId(room);
          setMessage(data);
          setStatus("ALLCAST");
  },[data, room, setMessage, setRoomId, setStatus])


  return (
    <div>
      <h2>WRITE TO ROOM</h2>

        <input
          type="text"
          onChange={(e) => setRoom(e.target.value)}
          placeholder="Room ID"
        />

        {/* <Editor data={incoming} setData={setData} /> */}
        <textarea name="" id="" value={incoming?.broadData} onChange={e=>setData(e.target.value)}></textarea>


    </div>
  );
}




export {CreateRoom,JoinRoom,AllCastFn}
