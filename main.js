// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";


// Your Firebase Config (Paste yours here)
 const firebaseConfig = {
  apiKey: "AIzaSyAiNMkxs_QUvryWxyC0VVxjo8Tki_mrKrY",
  authDomain: "gst-billing-68d80.firebaseapp.com",
  projectId: "gst-billing-68d80",
  storageBucket: "gst-billing-68d80.firebasestorage.app",
  messagingSenderId: "710619363596",
  appId: "1:710619363596:web:9988be43eff66c2d367129"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


// Register
window.register = function () {
  let email = document.getElementById("regEmail").value;
  let pass = document.getElementById("regPass").value;

  createUserWithEmailAndPassword(auth, email, pass)
    .then(() => {
      alert("Registration Successful!");
      window.location = "index.html";
    })
    .catch((error) => {
      alert(error.message);
    });
};


// Login
window.login = function () {
  let email = document.getElementById("logEmail").value;
  let pass = document.getElementById("logPass").value;

  signInWithEmailAndPassword(auth, email, pass)
    .then(() => {
      alert("Login Successful!");
      window.location = "dashboard.html";
    })
    .catch((error) => {
      alert(error.message);
    });
};


// Forgot Password
window.resetPass = function () {
  let email = document.getElementById("forEmail").value;

  sendPasswordResetEmail(auth, email)
    .then(() => {
      alert("Password Reset Email Sent!");
    })
    .catch((error) => {
      alert(error.message);
    });
};