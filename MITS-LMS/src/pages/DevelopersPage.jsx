import DeveloperPageHeader from '../components/developers/DeveloperPageHeader'
import DeveloperProfile from '../components/developers/DeveloperProfile'
import Footer from '../components/Footer'
import { developersData } from '../data/developersData'

/**
 * Standalone Meet the Developers page (/developers).
 */
export default function DevelopersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#191D26] text-[#F5F6F8]">
      <DeveloperPageHeader />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 px-5 py-12 sm:px-8 sm:py-16">
        {developersData.map((dev) => (
          <DeveloperProfile key={dev.id} developer={dev} />
        ))}
      </main>

      <Footer />
    </div>
  )
}
