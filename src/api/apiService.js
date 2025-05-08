import axios from 'axios';


// TODO: Replace it from the .env file
const API_URL = 'http://localhost:4000'; // Replace with your API URL

// Function to fetch tasks from the API
export const fetchTasks = async () => {
    try {
        const response = await axios.get(`${API_URL}/task/all`);
        return response.data;
    } catch (error) {
        console.error('Error fetching tasks:', error);
        throw error;
    }
};

// Function to add a new task to the API
export const addTask = async (task) => {
    try {
        const response = await axios.post(`${API_URL}/task`, task);
        console.log('Task added:', response.data); // Log the added task

        // Extract the task object from the response
        return response.data.task;
    } catch (error) {
        console.error('Error adding task:', error);
        throw error;
    }
};

// Function to delete a task from the API
export const deleteTask = async (taskId) => {
    try {
        const response = await axios.delete(`${API_URL}/task/${taskId}`);
        console.log('Task deleted:', response.data); // Log the response
        return response.data; // Return the response if needed
    } catch (error) {
        console.error('Error deleting task:', error);
        throw error;
    }
};

// Function to update the completed status of a task
export const updateTaskStatus = async (taskId, completed) => {
    try {
        const response = await axios.patch(`${API_URL}/task/${taskId}`, {completed});
        console.log('Task status updated:', response.data); // Log the response
        return response.data.task; // Return the updated task object
    } catch (error) {
        console.error('Error updating task status:', error);
        throw error;
    }
};