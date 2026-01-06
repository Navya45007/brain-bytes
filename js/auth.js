import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

window.login = function () {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => window.location.href = "dashboard.html")
    .catch(err => alert(err.message));
};

window.register = function () {
  createUserWithEmailAndPassword(auth, email.value, password.value)
    .then(() => alert("Registered Successfully"))
    .catch(err => alert(err.message));
};
