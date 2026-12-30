import DeveloperPageHeader from '../components/developers/DeveloperPageHeader'
import DeveloperProfile from '../components/developers/DeveloperProfile'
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

      <footer className="border-t border-[#343A46] bg-[#1D222D] px-5 py-6 text-center">
        <p className="text-sm font-semibold text-[#F5F6F8]">
          MITS-LMS — Laboratory Management System
        </p>
        <p className="mt-1 text-xs text-[#A3AAB8]">
          Developed by Somraj Lodhi and Tanishk Pal
        </p>
        <p className="mt-0.5 text-xs text-[#A3AAB8]">
          Madhav Institute of Technology & Science, Gwalior
        </p>
      </footer>
    </div>
  )
}
