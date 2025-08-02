// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB1O7u-D_w0FYbl7Kz6kGcIJs3gZHULFm4",
  authDomain: "intern-dashboard-a3239.firebaseapp.com",
  projectId: "intern-dashboard-a3239",
  storageBucket: "intern-dashboard-a3239.firebasestorage.app",
  messagingSenderId: "851936782440",
  appId: "1:851936782440:web:490283720db3a12f61f3dd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export{db};