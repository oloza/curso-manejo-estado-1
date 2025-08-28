import React from "react";

class ClassState extends React.Component{
    constructor(props){
        super(props);
        this.state={
            error:true,
        };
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
            <input placeholder="security code"/>
            <button 
                onClick={()=>this.setState(prevState=>({error:!prevState.error}))}
            >test</button>
        </div>
    )
}
}

export {ClassState};