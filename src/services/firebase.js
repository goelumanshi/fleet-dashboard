// Firebase Configuration provided by user
export const firebaseConfig = {
  apiKey: "AIzaSyCZP1mOklhPcpf1qYB5aqueiTN5da0pgXg",
  authDomain: "zagg-auth.firebaseapp.com",
  projectId: "zagg-auth",
  storageBucket: "zagg-auth.firebasestorage.app",
  messagingSenderId: "1088843737832",
  appId: "1:1088843737832:web:210f85485f872cdc25775d",
  measurementId: "G-BJXD67GLS3"
};

// Helper to ensure Firebase SDK scripts are loaded
function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = (err) => reject(err);
    document.head.appendChild(script);
  });
}

let firebaseInitPromise = null;

export async function getFirebaseAuth() {
  if (typeof window === 'undefined') return null;

  if (window.firebase && window.firebase.auth) {
    if (!window.firebase.apps.length) {
      window.firebase.initializeApp(firebaseConfig);
    }
    return window.firebase.auth();
  }

  if (!firebaseInitPromise) {
    firebaseInitPromise = (async () => {
      // Load Firebase App & Auth from Google CDN if not already in window
      if (!window.firebase) {
        await loadScript('https://www.gstatic.com/firebasejs/10.13.0/firebase-app-compat.js');
      }
      if (!window.firebase.auth) {
        await loadScript('https://www.gstatic.com/firebasejs/10.13.0/firebase-auth-compat.js');
      }
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(firebaseConfig);
      }
      return window.firebase.auth();
    })();
  }

  return firebaseInitPromise;
}

// Trigger Google Sign-In via Popup
export async function signInWithGooglePopup() {
  const auth = await getFirebaseAuth();
  const provider = new window.firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return await auth.signInWithPopup(provider);
}

// Sign out from Firebase
export async function signOutFromFirebase() {
  try {
    const auth = await getFirebaseAuth();
    if (auth) await auth.signOut();
  } catch (e) {
    console.warn('Firebase signout error:', e);
  }
}
