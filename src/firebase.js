import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDg4P0AwbT7Lgo-Kv7Kggx1bm26zDqbFbk",
  authDomain: "test2-ce798.firebaseapp.com",
  projectId: "test2-ce798",
  storageBucket: "test2-ce798.firebasestorage.app",
  messagingSenderId: "578762617281",
  appId: "1:578762617281:web:8b9a89a48b6ae63ed6ff40",
  measurementId: "G-5Q339XYK4T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export default app;