
import { auth, signInWithEmailAndPassword, sendPasswordResetEmail, onAuthStateChanged, GoogleAuthProvider, signInWithPopup } from "../../firebase.js";

const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginBtn = document.getElementById('loginBtn');
const btnText = loginBtn.querySelector('.btn-text');
const loader = loginBtn.querySelector('.loader');
const forgetPass = document.getElementById('forgot-password');
const googleSignInBtn = document.getElementById('google-signin');

const provider = new GoogleAuthProvider();

// Show loading state
const showLoading = () => {
    btnText.classList.add('d-none');
    loader.classList.remove('d-none');
    loginBtn.disabled = true;
};

// Hide loading state
const hideLoading = () => {
    btnText.classList.remove('d-none');
    loader.classList.add('d-none');
    loginBtn.disabled = false;
};

// Login function
const login = async (e) => {
    e.preventDefault();
    
    if (!loginEmail.value || !loginPassword.value) {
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

    showLoading();

    try {
        const userCredential = await signInWithEmailAndPassword(auth, loginEmail.value, loginPassword.value);
        const user = userCredential.user;
        
        Toastify({
            text: "Login Successful!",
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

// Forget password function
// const forgetPassword = async () => {
//     if (!loginEmail.value) {
//         Toastify({
//             text: "Please enter your email first",
//             duration: 3000,
//             close: true,
//             gravity: "top",
//             position: "right",
//             backgroundColor: "linear-gradient(to right, #FF5F6D, #FFC371)",
//         }).showToast();
//         return;
//     }

//     try {
//         await sendPasswordResetEmail(auth, loginEmail.value);
        
//         Toastify({
//             text: "Password reset email sent!",
//             duration: 3000,
//             close: true,
//             gravity: "top",
//             position: "right",
//             backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
//         }).showToast();
//     } catch (error) {
//         Toastify({
//             text: error.message,
//             duration: 3000,
//             close: true,
//             gravity: "top",
//             position: "right",
//             backgroundColor: "linear-gradient(to right, #FF5F6D, #FFC371)",
//         }).showToast();
//     }
// };
// Forget password function
const forgetPassword = async () => {
    console.log("[FORGOT] Button clicked");

    if (!loginEmail.value) {
        console.warn("[FORGOT] No email entered");
        Toastify({
            text: "Please enter your email first",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #FF5F6D, #FFC371)",
        }).showToast();
        return;
    }

    try {
        console.log("[FORGOT] Sending reset request to Firebase...");
        await sendPasswordResetEmail(auth, loginEmail.value);
        console.log("[FORGOT] Email sent successfully!");

        Toastify({
            text: "Password reset email sent!",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
        }).showToast();
    } catch (error) {
        console.error("[FORGOT] Error", error);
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


// Google Sign In function
const googleSignIn = async () => {
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        
        Toastify({
            text: "Google Sign In Successful!",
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
loginForm?.addEventListener('submit', login);
forgetPass?.addEventListener('click', forgetPassword);
googleSignInBtn?.addEventListener('click', googleSignIn);

// Check authentication state
onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.href = "../Dashboard/dashboard.html";
    }
});
