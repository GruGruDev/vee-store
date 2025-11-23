import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBVkusBVFom_sSyRPgUAcoaehbkDU6CLY0",
  authDomain: "vee-jewelry.firebaseapp.com",
  projectId: "vee-jewelry",
  storageBucket: "vee-jewelry.firebasestorage.app",
  messagingSenderId: "438473958036",
  appId: "1:438473958036:web:d6dc5373bf2582ff2a0a81",
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

export default app;
