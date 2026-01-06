import { auth } from "./firebase.js";
import { db } from "./firebase.js";
import {
  doc,
  getDoc,
  collection,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// 🔐 AUTH + ROLE CHECK
auth.onAuthStateChanged(async (user) => {
  if (!user) {
    alert("Please login first");
    window.location.href = "index.html";
    return;
  }

  // Check role from Firestore
  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists() || userSnap.data().role !== "admin") {
    alert("Access denied: Admins only");
    window.location.href = "dashboard.html";
    return;
  }

  // ✅ User is admin → load dashboard
  loadAdminDashboard();
});

// 📊 ADMIN DASHBOARD LOGIC
async function loadAdminDashboard() {
  const eventsDiv = document.getElementById("events");
  eventsDiv.innerHTML = "";

  const eventsSnapshot = await getDocs(collection(db, "events"));

  for (const eventDoc of eventsSnapshot.docs) {
    const eventData = eventDoc.data();

    const attendanceQuery = query(
      collection(db, "attendance"),
      where("eventId", "==", eventDoc.id)
    );

    const attendanceSnapshot = await getDocs(attendanceQuery);

    eventsDiv.innerHTML += `
      <div style="border:1px solid #ccc; padding:12px; margin:12px">
        <h3>${eventData.name}</h3>
        <p>${eventData.date} | ${eventData.venue}</p>
        <p><strong>Attendance Count:</strong> ${attendanceSnapshot.size}</p>
      </div>
    `;
  }
}
