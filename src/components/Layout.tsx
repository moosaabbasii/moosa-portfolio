import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from './Nav'
import Sidebar from './Sidebar'
import Footer from './Footer'
import BlockField from './BlockField'

const titles: Record<string, string> = {
  '/research': 'Research',
  '/projects': 'Projects',
  '/about': 'Profile',
  '/profile': 'Profile',
  '/contact': 'Contact',
}

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = titles[pathname] ? `${titles[pathname]} · Moosa Abbasi` : 'Moosa Abbasi'
  }, [pathname])

  return (
    <>
      <div className="site-backdrop" aria-hidden="true">
        <BlockField className="block-field--west" />
        <BlockField className="block-field--east" />
      </div>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Nav />
      <div className="site-body">
        <Sidebar />
        <main key={pathname} id="main-content" tabIndex={-1} className="main page-fade">
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  )
}
