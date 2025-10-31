// Firebase 설정 파일
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase 설정 정보
// 실제 프로젝트에 맞게 수정해야 합니다
const firebaseConfig = {
  apiKey: "AIzaSyA9gbiJ19sEwagSKy3HbYRRocfkMygpY1U",
  authDomain: "kyw-frontend.firebaseapp.com",
  projectId: "kyw-frontend",
  storageBucket: "kyw-frontend.firebasestorage.app",
  messagingSenderId: "533489475307",
  appId: "1:533489475307:web:e7290f3221b702c72da8ae",
  measurementId: "G-VL8B3029YC",
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);

// Firestore 데이터베이스 초기화
export const db = getFirestore(app);
export default app;
