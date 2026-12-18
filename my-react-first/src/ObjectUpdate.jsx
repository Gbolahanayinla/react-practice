import React, { useState } from 'react';

function ObjectUpdate(){

  const [car, setCar] = useState({
    name: 'Lexus',
    year: 2024,
    model: 'Toyota'
  })

  function nameChange(event){
    setCar(prevCar => {
      return {...prevCar, name: event.target.value}
    })
  }

  function yearChange(event){
    setCar(prevCar => {
      return {...prevCar, year: (event.target.value)}
    })
  }

  function modelChange(event){
    setCar(prevCar => {
      return {...prevCar, model: event.target.value}
    })
  }

  return(

    <div>

      <p>My car information includes: {car.name} {car.year} {car.model}</p>

      <input type="text" value={car.name} onChange={nameChange} /><br/> <br/>
      <input type="number" value={car.year} onChange={yearChange} /><br/> <br/>
      <input type="text" value={car.model} onChange={modelChange} /><br/> <br/>

    </div>
  )
};

export default ObjectUpdate