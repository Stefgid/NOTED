// ToDoList.jsx
import ToDoItem from './ToDoItem';

function ToDoList({ tasks, toggleTask, deleteTask }) {
  return (
    <ul className="todo_app__list">
      {tasks.map((task, index) => (
        <ToDoItem 
          key={`${task.id}-${index}`} // I need each task to have a unique key
          task={task} 
          toggleTask={(id, completed) => toggleTask(id, completed)} 
          deleteTask={deleteTask} 
        />
      ))}
    </ul>
  );
}

export default ToDoList;
