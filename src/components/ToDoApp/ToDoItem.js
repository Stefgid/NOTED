import styles from '../../styles/ToDoAppStyle.module.css'; // Import the CSS module

function ToDoItem({ task, toggleTask, deleteTask }) {
  return (
    <li 
      className={`${styles.todo_app__item} ${task.completed ? styles.completed : ''}`}
      onClick={() => toggleTask(task.id, task.completed)}
    >
      <span className={`${styles.todo_app__checkbox} ${task.completed ? styles.checked : ''}`}></span>
      <span className={styles.todo_app__text}>{task.text}</span>
      <button 
        className={styles.todo_app__delete_btn}
        onClick={(e) => {
          e.stopPropagation();  // Prevent toggle when clicking delete
          deleteTask(task.id);
        }}
      >
        ✕
      </button>
    </li>
  );
}

export default ToDoItem;
