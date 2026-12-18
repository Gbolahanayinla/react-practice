import {useState} from 'react';

function ArrayObject(){

  const [car, setCar] = useState([]);
  const [carYear, setCarYear] = useState(new Date().getFullYear());
  const [carModel, setCarModel] = useState('');
  const [carMake, setCarMake] = useState('');

  function handleAddCar(){
    const newCar = {
      year: carYear,
      model: carModel,
      make: carMake
    };
    setCar(previousCars => [...previousCars, newCar]);

    setCarYear(new Date().getFullYear());
    setCarModel('');
    setCarMake('');
  }

  function removeCar(index){
    const updatedCars = car.filter((_, i) => i !== index);
    setCar(updatedCars);
  }

  function handleCarYearChange(event){
    setCarYear(event.target.value);
  }

  function handleCarModelChange(event){
    setCarModel(event.target.value);
  }

  function handleCarMakeChange(event){
    setCarMake(event.target.value);
  }

  return(
    <div>
      <ul>
        {car.map((car, index) => (
          <li key={index} onClick={() => removeCar(index)}>
            {car.year} - {car.model} - {car.make}
          </li>
        ))}
      </ul>

      <input type='number' value={carYear} placeholder='Enter your car year' onChange={handleCarYearChange}/><br/><br/>
      <input type='text' value={carModel} placeholder='Enter your car model' onChange={handleCarModelChange}/><br/><br/>
      <input type='text' value={carMake} placeholder='Enter your car make' onChange={handleCarMakeChange}/><br/><br/>

      <button onClick={handleAddCar}>Add Car</button>
      
    </div>
  )


}

export default ArrayObject