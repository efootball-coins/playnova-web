import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  OAuthProvider,
  signInWithPopup,
  signInWithRedirect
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

const googleBtn = document.getElementById("googleSignInBtn");
const appleBtn = document.getElementById("appleSignInBtn");

function setButtonsDisabled(disabled) {
  if (googleBtn) googleBtn.disabled = disabled;
  if (appleBtn) appleBtn.disabled = disabled;
}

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

async function signInWithProvider(provider, providerName) {
  setButtonsDisabled(true);
  try {
    const result = await signInWithPopup(auth, provider);
    saveUserAndGoHome(result.user);
  } catch (error) {
    console.error(`${providerName} Sign-In Error:`, error.code, error.message);

    // إذا تم حظر النافذة المنبثقة أو لم تكن مدعومة على الجهاز، جرّب التحويل المباشر
    if (
      error.code === "auth/popup-blocked" ||
      error.code === "auth/operation-not-supported-in-this-environment"
    ) {
      try {
        await signInWithRedirect(auth, provider);
        return;
      } catch (redirectErr) {
        console.error(`${providerName} Redirect Error:`, redirectErr.message);
      }
    }

    setButtonsDisabled(false);
    alert(`خطأ في تسجيل الدخول عبر ${providerName}: ${error.message}`);
  }
}

if (googleBtn) {
  googleBtn.addEventListener("click", () => {
    signInWithProvider(googleProvider, "Google");
  });
}

if (appleBtn) {
  appleBtn.addEventListener("click", () => {
    signInWithProvider(appleProvider, "Apple");
  });
}
