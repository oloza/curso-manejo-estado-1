import React, { useEffect } from "react";

class ClassState extends React.Component{
    constructor(props){
        super(props);
        this.state={
            error:true,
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
            this.setState({loading:false})
            console.log('ending validation')

        },3000)
        }

    }

render(){
       return (
        <div>
            <h2>delete {this.props.name}</h2>
            <p>plese, write security code</p>
            { this.state.error &&(
                <p>Error: wrong code</p>
            )
            }
            { this.state.loading &&(
                <p>loading...</p>
            )
            }
            <input placeholder="security code"/>
            <button 
                // onClick={()=>this.setState(prevState=>({error:!prevState.error}))}
                onClick={()=>this.setState(prevState=>({loading:true}))}
            >test</button>
        </div>
    )
}
}

export {ClassState};