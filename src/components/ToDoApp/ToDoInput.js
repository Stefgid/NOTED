import { useState } from "react";
import styles from '../../styles/ToDoAppStyle.module.css'; // Import the CSS module

function ToDoInput({ addTask }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTask(text);
      setText('');
    }
  };

  return (
    <>
      <form className={styles.todo_app__input_container} onSubmit={handleSubmit}>
        <input
          className={styles.todo_app__input}
          type="text"
          placeholder="Add a task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className={styles.todo_app__add_btn}>Add</button>
      </form>
    </>
  );
}

export default ToDoInput;