// Import the functions you need from the SDKs you need
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { Platform } from 'react-native';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCETIIk_cOGA9Rrt6WkwO104n4-cdvvbow",
  authDomain: "intelliconn-20938.firebaseapp.com",
  projectId: "intelliconn-20938",
  storageBucket: "intelliconn-20938.firebasestorage.app",
  messagingSenderId: "2756105278",
  appId: "1:2756105278:web:01184099cb5a9bfed82d6f",
  measurementId: "G-GCL7STZWYY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
const db = getFirestore(app);
const storage = getStorage(app);

// Initialize Functions for all platforms (web and React Native)
let functions: any;
import("firebase/functions").then(({ getFunctions }) => {
  functions = getFunctions(app);
}).catch(() => {
  console.warn('Firebase Functions not available');
});

// Initialize Analytics only on web
let analytics;
if (Platform.OS === 'web') {
  // Dynamically import analytics only on web to avoid errors in Expo Go
  import("firebase/analytics").then(({ getAnalytics }) => {
    analytics = getAnalytics(app);
  }).catch(() => {
    // Analytics not available
  });
}

export { analytics, app, auth, db, functions, storage };

