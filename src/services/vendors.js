import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase'

function documentList(snapshot) {
  return snapshot.docs.map((item) => ({
    ...item.data(),
    id: item.id,
  }))
}

export function subscribeToVendors(onData, onError) {
  const vendorsQuery = query(
    collection(db, 'vendors'),
    where('approved', '==', true)
  )

  return onSnapshot(
    vendorsQuery,
    (snapshot) => onData(documentList(snapshot)),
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

export function subscribeToMyVendor(uid, onData, onError) {
  const vendorQuery = query(
    collection(db, 'vendors'),
    where('ownerUid', '==', uid)
  )

  return onSnapshot(
    vendorQuery,
    (snapshot) => onData(documentList(snapshot)[0] ?? null),
    onError
  )
}

export function subscribeToPendingVendors(onData, onError) {
  const vendorQuery = query(
    collection(db, 'vendors'),
    where('approved', '==', false)
  )

  return onSnapshot(
    vendorQuery,
    (snapshot) => onData(documentList(snapshot)),
    onError
  )
}

export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  })
}

export async function approveVendor(vendor) {
  const batch = writeBatch(db)

  batch.update(doc(db, 'vendors', vendor.id), { approved: true })
  batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })

  await batch.commit()
}

export function setVendorOpen(vendorId, isOpen) {
  return updateDoc(doc(db, 'vendors', vendorId), { isOpen })
}

export function addMenuItem(vendorId, item) {
  return addDoc(collection(db, 'vendors', vendorId, 'menu'), {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
  })
}

export function setItemAvailable(vendorId, itemId, available) {
  return updateDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId),
    { available }
  )
}

export function deleteMenuItem(vendorId, itemId) {
  return deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))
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
    batch.set(doc(db, 'vendors', id), {
      ...vendor,
      approved: true,
      ownerUid: null,
    })

    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }

  await batch.commit()
}