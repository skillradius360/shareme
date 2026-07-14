import { useState } from "react"

function CreateRoom({setStatus,setRoomId}){
  const [text,setText] = useState("")


  return (
    <div>
        <h2>CREATE</h2>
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
        <h2>CREATE</h2>
      <form onSubmit={
        (e)=>{e.preventDefault()
          setRoomId(text)
          setNames(name)
          setStatus("JOIN")}
      }>
        <input type="text" onChange={(e)=>setText(e.target.value)}/>
        <input type="text" onChange={(e)=>setName(e.target.value)}/>

        <button type='submit'>create</button></form>
    </div>
  )
}
export {CreateRoom,JoinRoom}