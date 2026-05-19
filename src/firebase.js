import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAR59qnQxV13rnJOIgd2PyToI7F8O8Ps3E",
  authDomain: "ecofocus-673ef.firebaseapp.com",
  projectId: "ecofocus-673ef",
  storageBucket: "ecofocus-673ef.firebasestorage.app",
  messagingSenderId: "543495879559",
  appId: "1:543495879559:web:62451016c8dde9a976f122"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);