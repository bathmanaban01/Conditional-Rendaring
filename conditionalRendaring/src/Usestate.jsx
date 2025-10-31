import React from 'react'

//function Usestate()
/*import { useState } from 'react'

const Usestate = () => {
     
    const [name , setname ] = useState("BATHU")
//    return (
        <>
            <h1>Usestate</h1>
            <h2> this is my nick name :{name}</h2>
            <h2>if you want to see my full name click the button</h2>
            <button onClick={() => setname("BATHMANABAN")}
            onDoubleClick={()=> setname("BATHU")}> click me </button>
      </>
    
  )
}


export default Usestate; */


//class useState

class car extends React.Component {

    constructor() {
        super();
        this.state = {
            color: "red"
        };
    }
    render() {
        return (
            <>
                <h1>My {this.state.color} Car</h1>
                <button onClick={() => this.setState({ color: "blue" })}>Change color</button>
            </>
        );
    }
        
    }
export default car;