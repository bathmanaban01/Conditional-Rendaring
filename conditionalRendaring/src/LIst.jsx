import React from 'react'

function cars() {
    const CarList = [
        { id : 1 ,name: "BMW", model: "2022" },
        { id : 2 ,name: "Audi", model: "2020" },
        { id : 3 ,name: "Mercedes", model: "2021" }
    ];
return (
    <>
        <h1>Car List</h1>
        <ul>
            {CarList.map((car ) => (
                <li key={car.id}> { car.id} - {car.name} - {car.model}</li>
            ))}
            </ul>
    </>
)
}


export default cars
