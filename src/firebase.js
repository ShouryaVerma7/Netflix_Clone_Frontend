import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth"; // ✅ FIXED: use 'firebase/auth', not '/cordova'
import {
  addDoc,
  collection,
  getFirestore,
} from "firebase/firestore/lite"; // ✅ correct Firestore import
import { toast } from "react-toastify";

// ✅ Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1dLVFQ8LcisC5RaJ-mJDvcGiMG4TRYsA",
  authDomain: "netflix-clone-3816b.firebaseapp.com",
  projectId: "netflix-clone-3816b",
  storageBucket: "netflix-clone-3816b.appspot.com", // ✅ FIXED: correct bucket domain
  messagingSenderId: "670048496339",
  appId: "1:670048496339:web:8a5108e39a96e7fff90226",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

//
// ---------------- SIGNUP ----------------
//
const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });

    alert("Signup successful!");
    console.log("User created:", user);
  } catch (error) {
    console.error("Signup error:", error);
    toast.error(error.code.split('/')[1].split('-').join(" "))
  }
};

//
// ---------------- LOGIN ----------------
//
const login = async (email, password) => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
    const user = res.user;
  
    console.log("Logged in:", user);
    return user;
  } catch (error) {
    console.error("Login error:", error);
    toast.error(error.code.split('/')[1].split('-').join(" "))
  }
};

//
// ---------------- LOGOUT ----------------
//
const logout = async () => {
  try {
    await signOut(auth);
    
  } catch (error) {
    console.error("Logout error:", error);
    toast.error(error.code)
  }
};

export { auth, db, login, signup, logout };
