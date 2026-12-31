import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
const firebaseConfig={apiKey:"AIzaSyBwE8ShbR0U0HYRQvdslTGBFsw9CQyCWsU",authDomain:"nieuwjaarsquiz-c1c31.firebaseapp.com",projectId:"nieuwjaarsquiz-c1c31",storageBucket:"nieuwjaarsquiz-c1c31.firebasestorage.app",messagingSenderId:"982338065642",appId:"1:982338065642:web:2386071647cb8cfe3bf393",measurementId:"G-E83YTBM7SP"};
export const app=initializeApp(firebaseConfig);
export const auth=getAuth(app);
export const db=getFirestore(app);