import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";

import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore/lite";

const firebaseConfig = {
  apiKey: "AIzaSyCZHDMYaGe-yeU_rcmr4R0sNVnfDk_sm9I",
  authDomain: "vanlife-7f573.firebaseapp.com",
  projectId: "vanlife-7f573",
  storageBucket: "vanlife-7f573.firebasestorage.app",
  messagingSenderId: "143636557157",
  appId: "1:143636557157:web:24c214b0d33112a8c2458c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const vansCollectionRef = collection(db, "vans");

export async function getVans() {
  const snapshot = await getDocs(vansCollectionRef);
  const vans = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
  return vans;
}

export async function getVan(id) {
  const docRef = doc(db, "vans", id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) {
    throw { message: "Van not found", status: 404 };
  }
  return { ...snapshot.data(), id: snapshot.id };
}
export function getHostId() {
  return localStorage.getItem("hostId");
}
export async function getHostVans() {
  const q = query(vansCollectionRef, where("hostId", "==", getHostId()));
  const snapshot = await getDocs(q);
  const hostVans = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
  console.log("docs trouvés:", snapshot.size);
  return hostVans;
}

export async function getHostVan(id) {
  const van = await getVan(id);
  if (van.hostId !== getHostId()) {
    throw { message: "This van is not yours", status: 403 };
  }
  return van;
}

const reviewsCollectionRef = collection(db, "reviews");

export async function getReviews() {
  await auth.authStateReady();
  const q = query(reviewsCollectionRef, where("hostId", "==", getHostId()));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ ...d.data(), id: d.id }));
}

export async function loginUser({ email, password }) {
  let cred;
  try {
    cred = await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    console.log(err);
    throw { message: "Email or incorrect password." };
  }

  const snap = await getDoc(doc(db, "users", cred.user.uid));
  return { ...snap.data(), uid: cred.user.uid, email: cred.user.email };
}

export async function logoutUser() {
  await signOut(getAuth());
  localStorage.removeItem("loggedin");
  localStorage.removeItem("hostId");
}

/*
functions used wither mirage.js server
export async function getVans(id) {
const url = id ? `/api/vans/${id}` : "/api/vans";
const res = await fetch(url);
if (!res.ok) {
  throw {
    message: "failed to fetch vans",
    statusText: res.statusText,
    status: res.status,
  };
}
const data = await res.json();
return data.vans;
}

export async function getHostVans(id) {
  const url = id ? `/api/host/vans/${id}` : "/api/host/vans";
  const res = await fetch(url);
  if (!res.ok) {
    throw {
      message: "failed to fetch vans",
      statusText: res.statusText,
      status: res.status,
    };
  }
  const data = await res.json();
  return data.vans;
}

export async function getReviews() {
  const res = await fetch("/api/host/reviews");
  if (!res.ok) {
    throw {
      message: "failed to fetch vans",
      statusText: res.statusText,
      status: res.status,
    };
  }
  const data = await res.json();
  return data.reviews;
}*/
