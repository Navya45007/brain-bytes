// js/firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// 🔹 Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCR-pU5YPWzaQwZnEsREDsJuT4Q45SR_Kk",
  authDomain: "brain-bytes-76960.firebaseapp.com",
  projectId: "brain-bytes-76960",
  storageBucket: "brain-bytes-76960.appspot.com",
  messagingSenderId: "344947264804",
  appId: "1:344947264804:web:482d00e78ada9c2c0bb7b1",
  measurementId: "G-WMDLX0412J"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔹 Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
