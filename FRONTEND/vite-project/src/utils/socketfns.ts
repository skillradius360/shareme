
function createRoomFn(roomId: string) {
    if (!roomId) throw new Error("roomId not passed")
    return {
        "state": "CREATE",
        "roomId": roomId,
    }
}



function joinRoomFn(roomId:string,name:string){
    return {
    "state":"JOIN", 
    roomId:roomId,
    name:name,
}   

}


function castRoomFn(roomId:string,message:string){
    return {
    "state":"ALLCAST", 
    roomId:roomId,
    message:message
    
}   

}

export { createRoomFn, joinRoomFn, castRoomFn }
