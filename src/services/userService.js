import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

export const fetchUserProfile = async (uid) => {
  const userRef = doc(db, 'users', uid)
  const snapshot = await getDoc(userRef)
  return snapshot.exists() ? snapshot.data() : null
}

export const saveUserProfile = async (uid, profile) => {
  const userRef = doc(db, 'users', uid)
  return await setDoc(userRef, {
    ...profile,
    createdAt: serverTimestamp(),
  })
}
