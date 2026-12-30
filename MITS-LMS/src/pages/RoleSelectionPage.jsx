import { useNavigate } from 'react-router-dom'
import iotBackground from '../assets/iot-background.jpg'
import ThemeToggle from '../components/common/ThemeToggle'
import InstitutionalHeader from '../components/InstitutionalHeader'
import RoleCard from '../components/RoleCard'
import { rolesData } from '../data/rolesData'

/**
 * Institutional Role Selection page.
 */
function RoleSelectionPage() {
  const navigate = useNavigate()

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-[#172b4d] dark:bg-[#14171D]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={iotBackground}
          alt=""
          className="h-full w-full object-cover object-center opacity-45 dark:opacity-25"
        />
        <div className="absolute inset-0 bg-[#172b4d]/45 dark:bg-[#14171D]/75" />
      </div>

      <div className="relative z-20 flex justify-end px-5 pt-4 sm:px-8">
        <ThemeToggle onDarkSurface />
      </div>

      <section className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 py-8 sm:px-8 sm:py-10">
        <InstitutionalHeader compact onDark />

        <div className="mt-8 text-center">
          <h2 className="text-lg font-semibold text-white sm:text-xl">
            Select Institutional Portal
          </h2>
          <p className="mt-1 text-sm text-slate-200">
            Choose your assigned role to continue to authentication.
          </p>
        </div>

        <div className="mt-7 grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          {rolesData.map((role) => (
            <RoleCard
              key={role.id}
              icon={role.icon}
              label={role.label}
              subtitle={role.subtitle}
              description={role.description}
              isSelected={false}
              onSelect={() => navigate(role.loginPath)}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default RoleSelectionPage
