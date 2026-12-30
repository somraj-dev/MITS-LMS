import { MapPin } from 'lucide-react'
import DeveloperSocialLinks from './DeveloperSocialLinks'

/**
 * Developer profile card inspired by clean dark engineering team profiles.
 */
export default function DeveloperProfile({ developer }) {
  return (
    <article className="rounded-xl border border-[#343A46] bg-[#1D222D] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
        {/* Left: Developer Photograph / Clean Initials Placeholder */}
        <div className="shrink-0">
          <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border border-[#343A46] bg-[#191D26] text-3xl font-semibold text-[#A99BFF] select-none sm:h-44 sm:w-44 lg:h-48 lg:w-48">
            {developer.avatar ? (
              <img
                src={developer.avatar}
                alt={developer.name}
                className={
                  developer.avatarClassName ??
                  'h-full w-full object-cover object-center'
                }
              />
            ) : (
              <span>{developer.initials}</span>
            )}
          </div>
        </div>

        {/* Right: Developer Information */}
        <div className="min-w-0 flex-1 space-y-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A99BFF] uppercase">
              {developer.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F5F6F8] sm:text-4xl">
              {developer.name}
            </h2>
            <p className="mt-1.5 text-lg font-semibold text-[#F5F6F8]/90">
              {developer.role}
            </p>
            <p className="mt-1 text-xs font-medium text-[#A3AAB8] sm:text-sm">
              {developer.department}
            </p>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-[#A3AAB8] sm:text-base">
            {developer.bio}
          </p>

          <div className="flex items-center gap-1.5 text-xs text-[#A3AAB8] sm:text-sm">
            <MapPin className="h-4 w-4 text-[#A99BFF]" strokeWidth={1.75} aria-hidden="true" />
            <span>{developer.location}</span>
          </div>

          <div className="pt-1">
            <DeveloperSocialLinks
              socials={developer.socials}
              name={developer.name}
            />
          </div>
        </div>
      </div>
    </article>
  )
}
