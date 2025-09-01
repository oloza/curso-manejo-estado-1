import React from "react";

const SECURITY_CODE='paradigma';

function UseState({name}){
    const[value,setValue]=React.useState('');
    const [error,setError]=React.useState(false);
    const[loading,setLoading]=React.useState(false);
    console.log(value)
    
    React.useEffect(()=>{
        console.log('start effect');
        // setError(false);

        if(!!loading){
        setTimeout(()=>{
            console.log('making validation')
            
            if(value===SECURITY_CODE){
                setLoading(false);
                setError(false);
            }else{ 
                setError(true);
                setLoading(false);
            }
            
            console.log('ending validation')

        },3000)
        }
        console.log('ending Effect');
    },[loading])

    return (
          <div>
            <h2>delete {name}</h2>
            <p>plese, write security code</p>
            {(error&& !loading) && (
                <p>Error: wrong code</p>
            )} 
            {loading && (
                <p>loading...</p>
            )}

            <input 
            placeholder="security code"
            value={value}
            onChange={(event)=>{
                setValue(event.target.value)
                // if(error){
                //     console.log('here->error')
                //     setError(false)
                // }
            }}
            />
            <button
            onClick={
                ()=>{
                    setLoading(true)
                    // setError(false)
                }
            }
            // onClick={()=>setError(prev=>!prev)}
            // onClick={()=>setError(!prev)}  both work fine
            >test</button>
        </div>
    )
}

export {UseState};