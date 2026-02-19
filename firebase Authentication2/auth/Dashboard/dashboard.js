
import { auth, signOut, onAuthStateChanged } from "../../firebase.js";

const logoutBtn = document.getElementById('logoutBtn');
const userName = document.getElementById('userName');
const profileImg = document.getElementById('profileImg');
const userEmail = document.getElementById('userEmail');
const userDisplayName = document.getElementById('userDisplayName');
const lastSignIn = document.getElementById('lastSignIn');
const emailVerified = document.getElementById('emailVerified');

// Logout function
const logout = async (e) => {
    e.preventDefault();
    try {
        await signOut(auth);
        
        Toastify({
            text: "Logout Successful!",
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

// Update user info in dashboard
const updateUserInfo = (user) => {
    // Update navbar
    userName.textContent = user.displayName || user.email.split('@')[0];
    if (user.photoURL) {
        profileImg.src = user.photoURL;
        profileImg.style.display = 'inline-block';
    } else {
        profileImg.style.display = 'none';
    }
    
    // Update user info section
    userEmail.textContent = user.email;
    userDisplayName.textContent = user.displayName || 'Not set';
    lastSignIn.textContent = user.metadata.lastSignInTime ? 
        new Date(user.metadata.lastSignInTime).toLocaleString() : 'Not available';
    emailVerified.textContent = user.emailVerified ? 'Yes' : 'No';
};

// Event listeners
logoutBtn?.addEventListener('click', logout);

// Check authentication state
onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = "../Login/login.html";
    } else {
        updateUserInfo(user);
    }
});
