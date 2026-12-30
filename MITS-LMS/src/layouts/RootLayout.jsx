import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'

/**
 * Shared institutional layout using the unified light ERP design system.
 */
function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text">
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default RootLayout
