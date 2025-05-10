// App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styles from './styles/App.module.css'
import ToDoApp from './pages/ToDoApp';
import SignUp from './pages/SignUp';

function App() {
  return (
    <Router>
      <div className={styles.app_body}>
        <Routes>
          <Route path="/" element={<SignUp />} />
          <Route path="/todo" element={<ToDoApp />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


// FIXME: Keep the last tasks on top of the completed tasks
// TODO: Start the report 
// TODO: search tasks 
// TODO: make folders 
// BUG: Does not work from other devices in the same netwrork 
