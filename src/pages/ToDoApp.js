import { useState, useEffect } from 'react';
import ToDoHeader from '../components/ToDoApp/ToDoHeader'; //  Path for ToDoHeader
import ToDoInput from '../components/ToDoApp/ToDoInput'; //  Path for ToDoInput
import ToDoList from '../components/ToDoApp/ToDoList'; //  Path for ToDoList
import { fetchTasks, addTask as addTaskToAPI, deleteTask as deleteTaskFromAPI, updateTaskStatus } from '../api/apiService'; //  Path for API functions
import styles from '../styles/ToDoAppStyle.module.css';

function ToDoApp() {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks from the backend when the component mounts
  useEffect(() => {
    const getTasks = async () => {
      try {
        const data = await fetchTasks(); // Use fetchTasks from api.js
        console.log('Fetched tasks:', data); // Log the fetched tasks to verify
        setTasks(data); // Update state with fetched tasks
      } catch (error) {
        console.error('Error fetching tasks:', error);
      }
    };

    getTasks();
  }, []);

  // Add a new task by posting it to the backend
  const addTask = async (text) => {
    try {
      const newTask = await addTaskToAPI({ text, completed: false }); // Post task to the backend
      console.log('New task added:', newTask); // Log the new task

      // Update the state with the new task
      setTasks((prevTasks) => [newTask, ...prevTasks]); // Use functional form to update state
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };



  const toggleTask = async (id, currentStatus) => {
    try {
      
      // Call the API to update the task's completed status
      const updatedTask = await updateTaskStatus(id, !currentStatus);

      // Update the state with the updated task
      setTasks(tasks.map(task => 
        task.id === id ? updatedTask : task
      ));
    } catch (error) {
      console.error('Error toggling task status:', error);
    }
  };

  const deleteTask = async (id) => {
    try {
        await deleteTaskFromAPI(id); // Call the API to delete the task
        setTasks(tasks.filter(task => task.id !== id)); // Update the state
    } catch (error) {
        console.error('Error deleting task:', error);
    }
  };


  const clearCompletedTasks = async () => {
    try {
      const completedTasks = tasks.filter(task => task.completed);

      await Promise.all(completedTasks.map(task => deleteTaskFromAPI(task.id))); // Delete each completed task from the API
      console.log('Deleted completed tasks:', completedTasks); // Log the deleted tasks
      setTasks(tasks.filter(task => !task.completed));
    } catch (error) {
      console.error('Error clearing completed tasks:', error);
    }
  };

  // Function to export tasks
  const exportTasks = () => {
    const fileContent = JSON.stringify(tasks, null, 2);
    const fileName = 'tasks.json';

    const blob = new Blob([fileContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Sort tasks by completed status and then by date
  // Uncompleted tasks first, then completed tasks sorted by date
  const sortedTasks = tasks.sort((a, b) => {
    if (!a.completed && b.completed) return -1; // Uncompleted tasks first
    if (a.completed && !b.completed) return 1;  // Completed tasks last
    if (a.completed === b.completed) {
      return new Date(a.createdAt) - new Date(b.createdAt); // Maintain original order by creation date
    }
    return 0;
  });

  return (
    <div className={styles.todo_app}>
      <h1 className={styles.todo_app__title}>Noted: Tasks</h1>
      <ToDoHeader />
      <ToDoInput addTask={addTask} />
      <ToDoList 
        tasks={sortedTasks} 
        toggleTask={(id, completed) => toggleTask(id, completed)} 
        deleteTask={deleteTask} 
      />
      <button 
        className={styles.todo_app__clear_btn} // Use styles object
        onClick={clearCompletedTasks}
      >
        Clear Completed
      </button>
      <button 
        className={styles.todo_app__export_btn} // Use styles object
        onClick={exportTasks}      
      >
        Export Tasks
      </button>
    </div>
  );
}

export default ToDoApp;
