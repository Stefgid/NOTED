// Input logic

import { useState } from "react"

//import { useState } from "react"

function ToDoInput({addTask}) {

    const [text,setText] = useState('')

    const handleSubmit =(e) => {
        e.preventDefault();
        if (text.trim()) {
            addTask(text);
            setText('');
        }
    }

    return(
        <>
            <form className="todo_app__input-container"  onSubmit={handleSubmit}>
                <input
                    className="todo_app__input"
                    type="text"
                    placeholder="Add a task"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                >
                </input>
                <button type="submit" className="todo_app__add-btn">Add</button>
            </form>
        </>
    )

}

export default ToDoInput