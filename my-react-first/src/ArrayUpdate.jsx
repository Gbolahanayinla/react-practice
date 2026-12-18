import {useState} from 'react';

function ArrayUpdate(){
 
  const [fruits, setFruits] = useState(['Apple', 'Banana', 'Mango']);

  function handleAddFruit(){

    const newFruit = document.getElementById('fruitInput').value
    document.getElementById('fruitInput').textContent = '';

    setFruits(prevFruits => {
      return [...prevFruits, newFruit]
    })
  }

  function handleRemoveFruit(index){
    const updatedFruits = fruits.filter((_, i) => i !== index);
    setFruits(updatedFruits);
  }

  return(
    <div>
      <h1>My favorite fruits are:</h1>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>

      <input type="text" id='fruitInput'  placeholder="Add a fruit"/>

      <button onClick={handleAddFruit}>Add</button>
      <button onClick={() => handleRemoveFruit(fruits.length - 1)}>Remove</button>
    </div>
  )
}

export default ArrayUpdate