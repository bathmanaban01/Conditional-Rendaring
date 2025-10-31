import React from 'react'
import { useState } from 'react'    

const objectUsestat = () => {
    const car = {
        name: "BMW",
        model: "2022",
        color: "red",
        year: "2020"
    }

    const [mycar, setmycar] = useState(car)

    function change() {
        setmycar({ ...mycar, color: "blue", year: "2023" })
    }   


    return (
        <>
            <h1>Object usestate</h1>
            <h2> My car name is : {mycar.name}</h2>
            <h2> My car model is : {mycar.model}</h2>
            <h2> My car color is : {mycar.color}</h2>
            <h2> My car year is : {mycar.year}</h2>
            <button onClick={change}> click me </button>
        </>
   
  )
}


export default objectUsestat;