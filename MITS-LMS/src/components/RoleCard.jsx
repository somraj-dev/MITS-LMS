import { ArrowRight } from 'lucide-react'

/**
 * Interactive role option card with smooth cursor pop-up / pop-down response.
 */
function RoleCard({ icon: Icon, label, subtitle, description, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`group flex w-full cursor-pointer flex-col items-start rounded-xl border p-6 text-left will-change-transform transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
        isSelected
          ? '-translate-y-1.5 scale-[1.03] border-sky-400/70 bg-[#334263] ring-2 ring-sky-400/25 shadow-2xl shadow-black/40 dark:border-[#3A4252] dark:bg-[#1D222B]'
          : 'border-white/12 bg-[#2B3752] shadow-md shadow-black/20 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-sky-300/45 hover:bg-[#32405E] hover:shadow-2xl hover:shadow-black/40 active:translate-y-0 active:scale-[0.99] dark:border-[#2C323E] dark:bg-[#171B22] dark:hover:border-[#3A4252] dark:hover:bg-[#1D222B]'
      }`}
    >
      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-[#202A40]/85 text-sky-300 transition-colors duration-200 group-hover:border-sky-300/30 group-hover:text-sky-200 dark:border-[#2C323E] dark:bg-[#14171D]">
          <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <ArrowRight
          className={`h-5 w-5 transition-transform duration-200 ease-out ${
            isSelected
              ? 'translate-x-1 text-sky-300'
              : 'text-slate-400 group-hover:translate-x-1 group-hover:text-white'
          }`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>

      <h2 className="mt-5 text-lg font-semibold tracking-[0.08em] text-white">
        {label}
      </h2>
      <p className="mt-1 text-xs font-medium tracking-wider text-sky-300/90 uppercase">
        {subtitle}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-slate-300">
        {description}
      </p>
    </button>
  )
}

export default RoleCard
