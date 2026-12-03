import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import { Loading } from './Status'

export default function Layout() {
  return (
    <>
      <Header />

      <main className="container">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </>
  )
}