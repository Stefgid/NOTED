// ToDoItem.jsx
function ToDoItem({ task, toggleTask, deleteTask }) {
  return (
    <li 
      className={`todo_app__item ${task.completed ? 'completed' : ''}`}
      onClick={() => toggleTask(task.id, task.completed)}
    >
      <span className={`todo_app__checkbox ${task.completed ? 'checked' : ''}`}></span>
      <span className="todo_app__text">{task.text}</span>
      <button 
        className="todo_app__delete-btn"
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
