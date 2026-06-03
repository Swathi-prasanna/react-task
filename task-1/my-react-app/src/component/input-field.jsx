import React, { useState } from "react";
function Greeting(){
    const[name,setName]=useState("");
    return(
        <div><h1>enter your name</h1>
        <input type="text" placeholder="store your name" value={name}onChange={(e)=>setName(e.target.value)}
        />
        <h1>Hello,{name?name:"Guest"}</h1>
        </div>
    );

}
export default Greeting;