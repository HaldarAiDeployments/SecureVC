// firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyCRsnVjim97dV4CK9tunmrSeWYGjltwEh4",
  authDomain: "instact-5ce80.firebaseapp.com",
  databaseURL: "https://instact-5ce80-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "instact-5ce80",
  storageBucket: "instact-5ce80.firebasestorage.app",
  messagingSenderId: "32031411277",
  appId: "1:32031411277:web:25eab6a5737df431cc6004"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();