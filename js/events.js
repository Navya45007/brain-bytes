import { db, auth } from "./firebase.js";
import {
  collection,
  getDocs,
  addDoc,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

/* ---------------- LOAD EVENTS ---------------- */
const eventsDiv = document.getElementById("events");

if (eventsDiv) {
  const snapshot = await getDocs(collection(db, "events"));

  snapshot.forEach(doc => {
    const e = doc.data();

    eventsDiv.innerHTML += `
      <div class="card">
        <h3>${e.name}</h3>
        <p>${e.date} | ${e.venue}</p>
	<button onclick="registerEvent('${doc.id}')">Register</button>
<a href="attendance.html?eventId=${doc.id}" class="link-btn">
  Mark Attendance
</a>

      </div>
    `;
  });
}

/* ---------------- REGISTER FUNCTION ---------------- */
window.registerEvent = async function (eventId) {
  const user = auth.currentUser;

  if (!user) {
    alert("Please login as a student to register");
    return;
  }

  // Prevent duplicate registration
  const q = query(
    collection(db, "registrations"),
    where("eventId", "==", eventId),
    where("userId", "==", user.uid)
  );

  const existing = await getDocs(q);

  if (!existing.empty) {
    alert("You have already registered for this event");
    return;
  }

  await addDoc(collection(db, "registrations"), {
    eventId,
    userId: user.uid,
    registeredAt: new Date()
  });

  alert("Registered successfully!");
};
eventsDiv.innerHTML += `
  <div class="event-card">
    <h3>${e.name}</h3>
    <p>${e.date} | ${e.venue}</p>

    <button onclick="registerEvent('${doc.id}')">Register</button>

    <a href="feedback.html?eventId=${doc.id}" class="link-btn">
      Give Feedback
    </a>
  </div>
`;

