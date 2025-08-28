import React from "react";

function UseState({name}){
    const [error,setError]=React.useState(true);
    return (
          <div>
            <h2>delete {name}</h2>
            <p>plese, write security code</p>
            {error && (
                <p>Error: wrong code</p>
            )} 
            <input placeholder="security code"/>
            <button
            onClick={()=>setError(prev=>!prev)}
            // onClick={()=>setError(!prev)}  both work fine
            >test</button>
        </div>
    )
}

export {UseState};