import {
  collection,
  doc,
  onSnapshot,
  query,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase'

export function subscribeToVendors(onData, onError) {
  return onSnapshot(
    collection(db, 'vendors'),
    (snapshot) => {
      onData(snapshot.docs.map((item) => ({
        ...item.data(),
        id: item.id,
      })))
    },
    onError
  )
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snapshot) => {
      onData(
        snapshot.exists()
          ? { ...snapshot.data(), id: snapshot.id }
          : null
      )
    },
    onError
  )
}

export function subscribeToMenu(vendorId, category, onData, onError) {
  const menuRef = collection(db, 'vendors', vendorId, 'menu')

  const menuQuery = category === 'All'
    ? menuRef
    : query(menuRef, where('category', '==', category))

  return onSnapshot(
    menuQuery,
    (snapshot) => {
      onData(snapshot.docs.map((item) => ({
        ...item.data(),
        id: item.id,
        vendorId,
      })))
    },
    onError
  )
}

export function subscribeToCategory(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'preferences', uid),
    (snapshot) => {
      onData(snapshot.exists() ? snapshot.data().category ?? 'All' : 'All')
    },
    onError
  )
}

export function saveCategory(uid, category) {
  return setDoc(
    doc(db, 'preferences', uid),
    { category },
    { merge: true }
  )
}

export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), vendor)

    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }

  await batch.commit()
}