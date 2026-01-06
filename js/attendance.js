import { auth } from "./firebase.js";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { db } from "./firebase.js";

// Load events
const eventsDiv = document.getElementById("events");

const snapshot = await getDocs(collection(db, "events"));

snapshot.forEach(docSnap => {
  const e = docSnap.data();

  eventsDiv.innerHTML += `
    <div style="border:1px solid #ccc; padding:10px; margin:10px">
      <h3>${e.name}</h3>
      <p>${e.date} | ${e.venue}</p>
      <button onclick="markAttendance('${docSnap.id}')">
        Mark Attendance
      </button>
    </div>
  `;
});

window.markAttendance = async function (eventId) {
  const user = auth.currentUser;

  if (!user) {
    alert("Please login first");
    return;
  }

  const attendanceId = `${eventId}_${user.uid}`;
  const attendanceRef = doc(db, "attendance", attendanceId);

  const exists = await getDoc(attendanceRef);

  if (exists.exists()) {
    alert("Attendance already marked");
    return;
  }

  await setDoc(attendanceRef, {
    eventId: eventId,
    userId: user.uid,
    markedAt: new Date()
  });

  alert("Attendance marked successfully!");
};
