import React from "react"
export function Test(props){
return(
      console.log(props.name)
    
    )
}
Test 
export default class Testt extends React.Component{
constructor(){
super()
this.state={message:"Bien venu visiteur",btnMessage:"inscription"}
}
inscription(){
this.setState({message:"votre inscription est effectuée",btnMessage:"merci"})
}
render(){
return(<div>
<h2>{this.state.message}</h2>
<button onClick={()=>this.inscription()} >{this.state.btnMessage}</button>
</div>)
}
}