import React from "react";

const SECURITY_CODE='paradigma';

function UseState({name}){

    const[state,setState]=React.useState({
        value   :'',
        error   :false,
        loading :false
    })
    const [value,setValue]  =React.useState('');
    const [error,setError]  =React.useState(false);
    const [loading,setLoading]=React.useState(false);
    
    console.log(state.value)
    
    React.useEffect(()=>{
        console.log('start effect');

        if(!!state.loading){
        setTimeout(()=>{
            console.log('making validation')
            
            if(state.value===SECURITY_CODE){
                setState({
                    loading:false,
                })
            }else{ 
                setState({
                    loading:false,
                    error:true
                })
            }
            console.log('ending validation')
        },3000)
        }
        console.log('ending Effect');
    },[state.loading])

    return (
          <div>
            <h2>delete {name}</h2>
            <p>plese, write security code</p>
            {(state.error&& !state.loading) && (
                <p>Error: wrong code</p>
            )} 
            {state.loading && (
                <p>loading...</p>
            )}

            <input 
            placeholder="security code"
            value={state.value}
            onChange={(event)=>{
                setState({
                    value:event.target.value
                })
            }}
            />
            <button
            onClick={
                ()=>{
                    setState({loading:true})
                }
            }
            // onClick={()=>setError(prev=>!prev)}
            // onClick={()=>setError(!prev)}  both work fine
            >test</button>
        </div>
    )
}
export {UseState};