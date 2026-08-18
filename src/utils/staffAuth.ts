import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as fbSignOut, 
  onAuthStateChanged, 
  User 
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };

export const staffGoogleLogin = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;
  // Create user doc if not exists
  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) {
    await setDoc(userRef, {
      email: user.email || '',
      name: user.displayName || user.email?.split('@')[0] || '',
      role: 'staff', // default role
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  }
  return result;
};

export const staffEmailLogin = (e: string, p: string) => signInWithEmailAndPassword(auth, e, p);

export const staffCreateAccount = async (e: string, p: string, role: string = 'staff') => {
  const assignedRole = e.toLowerCase() === 'holistic@holisticinhomecare.com.au' ? 'admin' : role;
  const result = await createUserWithEmailAndPassword(auth, e, p);
  const user = result.user;
  // Initialize user document
  await setDoc(doc(db, 'users', user.uid), {
    email: user.email || '',
    name: user.email?.split('@')[0] || '',
    role: assignedRole,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return result;
};

export const staffLogout = () => fbSignOut(auth);
export const subscribeAuth = (cb: (user: User | null) => void) => onAuthStateChanged(auth, cb);


