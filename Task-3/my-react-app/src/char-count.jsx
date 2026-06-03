import React,{useState} from "react";
function CharacterCounter(){
    const [text,setText]=useState("");
    useState("")
    return(
    <div>
        <h1>
            Character Counter
        </h1>
        <input type="text" placeholder="Type Something" value={text} onChange={(e)=>setText(e.target.value)}/>
        <p>Current Text:{text} </p>
        <p>Character Count: {text.length}</p>
    </div>
    );
}
export default
CharacterCounter;
