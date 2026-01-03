import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  User as FirebaseUser, 
  onAuthStateChanged,
  getIdToken
} from "firebase/auth";
import { auth } from "@/lib/firebase";

// Instancja providera (prywatna dla modułu)
const googleProvider = new GoogleAuthProvider();

export const loginWithGoogle = async (): Promise<FirebaseUser> => {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
};

export const logout = async (): Promise<void> => {
  await signOut(auth);
};

export const onAuthStateChange = (callback: (user: FirebaseUser | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

export const getToken = async (): Promise<string | null> => {
  const user = auth.currentUser;
  if (!user) return null;
  return getIdToken(user);
};