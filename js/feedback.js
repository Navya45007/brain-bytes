import { db, auth } from "./firebase.js";
import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// Get eventId from URL
const params = new URLSearchParams(window.location.search);
const eventId = params.get("eventId");

window.submitFeedback = async function () {
  const feedbackText = document.getElementById("feedbackText").value;
  const rating = document.getElementById("rating").value;
  const user = auth.currentUser;

  if (!feedbackText || !rating) {
    alert("Please fill all fields");
    return;
  }

  await addDoc(collection(db, "feedback"), {
    eventId: eventId,
    userId: user ? user.uid : "anonymous",
    feedback: feedbackText,
    rating: rating,
    createdAt: serverTimestamp()
  });

  alert("Thank you for your feedback!");
  window.location.href = "dashboard.html";
};
