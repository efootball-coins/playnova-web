import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  OAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD3jRV8912aactm0tDQjKdYOKh7Pj7Fpm8",
  authDomain: "my-website-d31a3.firebaseapp.com",
  projectId: "my-website-d31a3",
  storageBucket: "my-website-d31a3.firebasestorage.app",
  messagingSenderId: "797837935727",
  appId: "1:797837935727:web:114901837f514a4608799a",
  measurementId: "G-NCJNQJ190L"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

const appleProvider = new OAuthProvider("apple.com");
appleProvider.addScope("email");
appleProvider.addScope("name");

function saveUserAndGoHome(user) {
  const userData = {
    uid: user.uid,
    displayName: user.displayName || "مستخدم جديد",
    email: user.email || "user@example.com",
    photoURL: user.photoURL || ""
  };
  localStorage.setItem("appUser", JSON.stringify(userData));
  window.location.href = "home.html";
}

document.getElementById("googleSignInBtn").addEventListener("click", async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    saveUserAndGoHome(result.user);
  } catch (error) {
    console.error("Google Sign-In Error:", error.message);
    alert("خطأ في تسجيل الدخول عبر Google: " + error.message);
  }
});

document.getElementById("appleSignInBtn").addEventListener("click", async () => {
  try {
    const result = await signInWithPopup(auth, appleProvider);
    saveUserAndGoHome(result.user);
  } catch (error) {
    console.error("Apple Sign-In Error:", error.message);
    alert("تسجيل الدخول عبر Apple غير متاح حالياً على هذا الجهاز: " + error.message);
  }
});