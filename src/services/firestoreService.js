import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

export const fetchDoctors = async () => {
  const snapshot = await getDocs(collection(db, 'doctors'))
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
}
