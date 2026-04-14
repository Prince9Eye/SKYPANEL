// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyByexbymSDT6o-RXfHTaWL-X5TpuYyoCds",
  authDomain: "skyloader-5a4e0.firebaseapp.com",
  databaseURL: "https://skyloader-5a4e0-default-rtdb.firebaseio.com",
  projectId: "skyloader-5a4e0",
  storageBucket: "skyloader-5a4e0.firebasestorage.app",
  messagingSenderId: "822209558839",
  appId: "1:822209558839:web:443fdf05ade30a6df642b2",
  measurementId: "G-CHFRTSZ731"


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };