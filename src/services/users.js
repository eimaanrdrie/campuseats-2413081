import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../firebase'

export async function ensureUserProfile(user, name) {
  const ref = doc(db, 'users', user.uid)
  const snapshot = await getDoc(ref)

  if (!snapshot.exists()) {
    await setDoc(ref, {
      name: name ?? user.displayName ?? '',
      email: user.email,
      role: 'student',
      createdAt: serverTimestamp(),
    })
  } else if (name && !snapshot.data().name) {
    await updateDoc(ref, { name })
  }
}

export function subscribeToProfile(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'users', uid),
    (snapshot) => {
      onData(snapshot.exists() ? snapshot.data() : null)
    },
    onError
  )
}