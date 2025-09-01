import React, { useEffect } from "react";

const SECURITY_CODE='paradigma'

class ClassState extends React.Component{

    constructor(props){
        super(props);
        this.state={
            value:'',
            error:false,
            loading:false
        };
    }
    // UNSAFE_componentWillMount(){
    //     console.log('willMount')
    // }
    // componentDidMount(){
    //     console.log('didMOunt')
    // }
    // componentWillUnmount(){
    //     console.log('unMount')
    // }

    componentDidUpdate(){
        console.log('didUpdating')

        if(!!this.state.loading){
        setTimeout(()=>{
            console.log('making validation')
        
            if(SECURITY_CODE===this.state.value){
                this.setState({error:false,loading:false})
            }else{
                this.setState({error:true,loading:false});
            }
            console.log('ending validation')

        },3000)
        }

    }

render(){
    const {error, loading, value} =this.state;
       return (
        <div>
            <h2>delete {this.props.name}</h2>
            <p>plese, write security code</p>
            { (error && !loading) &&(
                <p>Error: wrong code</p>
            )
            }
            { loading &&(
                <p>loading...</p>
            )
            }
            <input placeholder="security code"
             onChange={(event)=>{
                this.setState({value:event.target.value})
            }}
            />
            <button 
                // onClick={()=>this.setState(prevState=>({error:!prevState.error}))}
                onClick={()=>this.setState(prevState=>({loading:true}))}
            >test</button>
        </div>
    )
}
}

export {ClassState};