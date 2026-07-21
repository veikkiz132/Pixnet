// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

// Vaihda nämä oman Firebase-projektisi tietoihin
const firebaseConfig = {
  apiKey: "OMA_API_KEY",
  authDomain: "OMA_PROJEKTI.firebaseapp.com",
  projectId: "OMA_PROJEKTI",
  storageBucket: "OMA_PROJEKTI.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:ABCDEFGHIJKLMN"
};

// Käynnistä Firebase
const app = initializeApp(firebaseConfig);

// Palvelut
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Vie käyttöön muissa tiedostoissa
export { auth, db, storage };
