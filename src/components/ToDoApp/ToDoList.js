import styles from '../../styles/ToDoAppStyle.module.css'; // Import the CSS module
import ToDoItem from './ToDoItem';

function ToDoList({ tasks, toggleTask, deleteTask }) {
  return (
    <ul className={styles.todo_app__list}>
      {tasks.map((task, index) => (
        <ToDoItem 
          key={`${task.id}-${index}`} // Ensure each task has a unique key
          task={task} 
          toggleTask={(id, completed) => toggleTask(id, completed)} 
          deleteTask={deleteTask} 
        />
      ))}
    </ul>
  );
}

export default ToDoList;
