import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const firebaseConfig = {
    apiKey: "AIzaSyApdvAl7d7YeoWlIeckFwrSjoHBZZu4CsM",
    authDomain: "raed-6b673.firebaseapp.com",
    projectId: "raed-6b673",
    storageBucket: "raed-6b673.firebasestorage.app",
    appId: "1:127292621463:web:a706abac0f5d039e97dfd2",
    messagingSenderId: "127292621463",
    measurementId: "G-VHCKMN4J5Q"
};

// 🔥 أهم سطرين
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// (اختياري)
export function isFirebaseConfigured() {
    return Object.values(firebaseConfig).every((value) => value && !String(value).startsWith("YOUR_"));
}
