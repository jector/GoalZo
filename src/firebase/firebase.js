import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace the following with your app's Firebase project configuration
// You can find this in the Firebase Console -> Project Settings -> General -> Your apps
const firebaseConfig = {
    apiKey: "AIzaSyDmVsX6mMdNR16cp7fIVpCE7Q-YkJ9IbMg",
    authDomain: "fir-firebase-d95ca.firebaseapp.com",
    projectId: "fir-firebase-d95ca",
    storageBucket: "fir-firebase-d95ca.firebasestorage.app",
    messagingSenderId: "730034721322",
    appId: "1:730034721322:web:72f3ff0a8e0ccfc241e953"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

export { db };
