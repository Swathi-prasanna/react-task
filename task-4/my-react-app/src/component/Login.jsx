import React,{useState} from "react";
function UserDetails(){
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const[showDetails,setShowDetails]=useState(false);
    return(
        <div>
            <h2>User Login</h2>
            <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}/>
            <br />
            <br />
            <input type="password" placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <br />
            <br />
            <button onClick={()=>setShowDetails(true)}>Show Details</button>
            {showDetails &&(<div>
                <h3>Details</h3>
                <p>Username:{username}</p>
                <p>Password:{password}</p>

            </div>)}
        </div>
    );
}
export default UserDetails;