import React, {useState} from 'react'

function ToDo(){
    const[task, setTask] = useState(["eat", "go"]);
    const[newTask, setNewTask] = useState("");
    function handleInputChange(event){
        setNewTask(event.target.value);
    }
    function addTask(){
        if(newTask.trim() !== ""){
        setTask(t =>[...t, newTask]);
        setNewTask("");
        }
    }
    function deleteTask(index){
        const updatedTask = task.filter((_, i)=> index !== i);
        setTask(updatedTask);
    }
    function moveTaskUp(index){
        if(index>0){
            const updatedTask =[...task];
            [updatedTask[index], updatedTask[index -1]] =[updatedTask[index -1],updatedTask[index]];
            setTask(updatedTask);
        }
    }
    function moveTaskDown(index){
        if(index<task.length-1){
            const updatedTask =[...task];
            [updatedTask[index], updatedTask[index + 1]] =[updatedTask[index +1],updatedTask[index]];
            setTask(updatedTask);
        }
    }
    function handleKeyDown(event){
        if(event.key === "Enter")
            addTask();
    }
    return(
        <>
        <div className="to-do-list">
            <h1>To-Do List</h1>
            <input type="text" 
                    value={newTask} 
                    placeholder="enter a task..." 
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}></input>
            <button className="add-button" onClick={addTask}>add Task</button>
        </div>
        
        <ol>
            {task.map((task, index)=>
                    <li>
                        <span className="text">{task}</span>
                        <button className="delete-button"
                                onClick={()=>deleteTask(index)}>delete</button>
                        <button className="move-button"
                                onClick={()=>moveTaskUp(index)}>Move Up</button>
                        <button className="move-button"
                                onClick={()=>moveTaskDown(index)}>Move Down</button>
                    </li>
            )}
        </ol>
        </>
    )
}
export default ToDo