import { useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth'
import { auth } from '../firebase'
import {
  ensureUserProfile,
  subscribeToProfile,
} from '../services/users'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let stopProfile = () => {}
    let active = true
    let authVersion = 0

    const stopAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      const version = ++authVersion

      stopProfile()
      stopProfile = () => {}
      setUser(firebaseUser)
      setProfile(null)

      if (!firebaseUser) {
        setLoading(false)
        return
      }

      setLoading(true)

      try {
        await ensureUserProfile(firebaseUser)

        if (!active || version !== authVersion) {
          return
        }

        stopProfile = subscribeToProfile(
          firebaseUser.uid,
          (data) => {
            setProfile(data)
            setLoading(false)
          },
          (error) => {
            console.error('Could not load profile:', error)
            setLoading(false)
          }
        )
      } catch (error) {
        console.error('Could not create profile:', error)

        if (active && version === authVersion) {
          setLoading(false)
        }
      }
    })

    return () => {
      active = false
      authVersion += 1
      stopAuth()
      stopProfile()
    }
  }, [])

  async function register(name, email, password) {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    )

    await updateProfile(credential.user, { displayName: name })
    await ensureUserProfile(credential.user, name)
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
  }

  function loginWithGoogle() {
    return signInWithPopup(auth, new GoogleAuthProvider())
  }

  function logout() {
    return signOut(auth)
  }

  const role = profile?.role ?? null

  const value = {
    user,
    profile,
    role,
    loading,
    register,
    login,
    loginWithGoogle,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}