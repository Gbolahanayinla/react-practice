import {useState} from 'react';

function ToDoList(){

  const [tasks, setTasks] = useState(['Pray to God', 'Eat breakfast', 'Go to school']);
  const [newTask, setNewTask] = useState('');

  function handleInputChange(event){
    setNewTask(event.target.value);
  }

  function handleAddTask(){
    if(newTask.trim() !== ''){
      setTasks(previousTasks => [...previousTasks, newTask]);
      setNewTask('');
    }
  }

  function removeTask(index){
    setTasks(previousTasks => previousTasks.filter((_, i) => i !== index));
  }

  function moveTaskUp(index){
    if(index > 0){
      setTasks(previousTasks => {
        const newTasks = [...previousTasks];
        [newTasks[index - 1], newTasks[index]] = [newTasks[index], newTasks[index - 1]];
        return newTasks;
      });
    }
  }

  function moveTaskDown(index){
    if(index < tasks.length - 1){
      setTasks(previousTasks => {
        const newTasks = [...previousTasks];
        [newTasks[index], newTasks[index + 1]] = [newTasks[index + 1], newTasks[index]];
        return newTasks;
      });
    }
  }

  return(
    
    <div className="to-do-list">
      <h1>To-Do List</h1>
      <div>
        <input type="text" 
          value={newTask} 
          onChange={handleInputChange} 
          placeholder="Add a new task"/>

        <button className='add-button' onClick={handleAddTask}>Add</button>
      </div>

      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className='text'>{task}</span>
            <button className='remove-button' onClick={() => removeTask(index)}>Remove</button>
            <button className='move-button' onClick={() => moveTaskUp(index)}>⬆️</button>
            <button className='move-button' onClick={() => moveTaskDown(index)}>⬇️</button>
          </li>
        ))}
      </ol>
    </div>
  )

}

export default ToDoList;