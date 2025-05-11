import { useNavigate } from 'react-router-dom'; // Import useNavigate
import styles from '../styles/SignUpStyle.module.css'; // Import the CSS file

function SignUp() {
  const navigate = useNavigate(); // Initialize useNavigate

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent the default form submission behavior
    console.log('Sign-up successful!');
    navigate('/todo'); // Navigate to the To-Do page ("/")
  };

  return (
    <div className={styles.signup_page_container}>
      <div className={styles.signup_container}>
        <h1 className={styles.signup_title}>NOTED</h1>
        <form onSubmit={handleSubmit} className={styles.signup_form}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            className={styles.signup_input}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className={styles.signup_input}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className={styles.signup_input}
            required
          />
          <button type="submit" className={styles.signup_button}>Sign In</button>
          <button type="submit" className={styles.signup_button}>Sign Up</button>

        </form>
      </div>
    </div>
  );
}

export default SignUp;




// TODO: Break signup.js to components
// TODO: add forgot username/password buttons 





/*
    TODO:   - Start working on user authentication backend
*/