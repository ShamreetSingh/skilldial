// Import the necessary functions from the Firebase SDKs
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBsCi6sEUTWJF-0BKQiKRphSfrYw3O9Kxk",
  authDomain: "skilldial.firebaseapp.com",
  projectId: "skilldial",
  storageBucket: "skilldial.firebasestorage.app",
  messagingSenderId: "719794166498",
  appId: "1:719794166498:web:d4cf348d3a8c88162f5cbb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Get references to the HTML elements
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginButton = document.getElementById('loginButton');
const signupButton = document.getElementById('signupButton');

// --- Event Listener for the Sign-Up Button ---
signupButton.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    try {
        // Use Firebase to create a new user with email and password
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log("Successfully signed up!", user);
        alert("Sign-up successful! Please log in.");
    } catch (error) {
        // Handle errors (e.g., weak password, email already in use)
        console.error("Error signing up:", error.message);
        alert(`Sign-up failed: ${error.message}`);
    }
});

// --- Event Listener for the Login Button ---
loginButton.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    try {
        // Use Firebase to sign in the user
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log("Successfully logged in!", user);
        
        // **Redirect to the main content page upon successful login**
        window.location.href = 'index.html'; 
    } catch (error) {
        // Handle errors (e.g., wrong password, user not found)
        console.error("Error logging in:", error.message);
        alert(`Login failed: ${error.message}`);
    }
});