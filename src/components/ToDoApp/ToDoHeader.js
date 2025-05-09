import styles from '../../styles/ToDoAppStyle.module.css'; // Import the CSS module

function ToDoHeader() {
  return (
    <div className={styles.todo_app__header}>
      <h1 className={styles.todo_app__title}>NOTED</h1>
    </div>
  );
}

export default ToDoHeader;
