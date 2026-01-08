import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDBqs10jaAwAT5oUg6E0tlpEYZwTS0l_I0",
  authDomain: "cumplelau-ca67a.firebaseapp.com",
  projectId: "cumplelau-ca67a",
  storageBucket: "cumplelau-ca67a.firebasestorage.app",
  messagingSenderId: "708264750050",
  appId: "1:708264750050:web:d62e85e1774a13723127bb",
  measurementId: "G-3C88BLNZM8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db, analytics };
