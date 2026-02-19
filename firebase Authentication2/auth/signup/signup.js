
import { auth, createUserWithEmailAndPassword, onAuthStateChanged, GoogleAuthProvider, signInWithPopup } from "../../firebase.js";

const signupForm = document.getElementById('signupForm');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const confirmPassword = document.getElementById('confirmPassword');
const signupBtn = document.getElementById('signupBtn');
const btnText = signupBtn.querySelector('.btn-text');
const loader = signupBtn.querySelector('.loader');
const googleSignupBtn = document.getElementById('google-signup');

const provider = new GoogleAuthProvider();

// Show loading state
const showLoading = () => {
    btnText.classList.add('d-none');
    loader.classList.remove('d-none');
    signupBtn.disabled = true;
};

// Hide loading state
const hideLoading = () => {
    btnText.classList.remove('d-none');
    loader.classList.add('d-none');
    signupBtn.disabled = false;
};

// Signup function
const signup = async (e) => {
    e.preventDefault();
    
    if (!signupEmail.value || !signupPassword.value || !confirmPassword.value) {
        Toastify({
            text: "Please fill in all fields",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #FF5F6D, #FFC371)",
        }).showToast();
        return;
    }

    if (signupPassword.value !== confirmPassword.value) {
        Toastify({
            text: "Passwords do not match",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #FF5F6D, #FFC371)",
        }).showToast();
        return;
    }

    if (signupPassword.value.length < 6) {
        Toastify({
            text: "Password should be at least 6 characters",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #FF5F6D, #FFC371)",
        }).showToast();
        return;
    }

    showLoading();

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, signupEmail.value, signupPassword.value);
        const user = userCredential.user;
        
        Toastify({
            text: "Account created successfully!",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
        }).showToast();
        
        // Redirect will be handled by onAuthStateChanged
    } catch (error) {
        hideLoading();
        
        Toastify({
            text: error.message,
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #FF5F6D, #FFC371)",
        }).showToast();
    }
};

// Google Sign Up function
const googleSignUp = async () => {
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        
        Toastify({
            text: "Google Sign Up Successful!",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
        }).showToast();
        
        // Redirect will be handled by onAuthStateChanged
    } catch (error) {
        Toastify({
            text: error.message,
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #FF5F6D, #FFC371)",
        }).showToast();
    }
};

// Event listeners
signupForm.addEventListener('submit', signup);
googleSignupBtn.addEventListener('click', googleSignUp);

// Check authentication state
onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.href = "../Dashboard/dashboard.html";
    }
});
