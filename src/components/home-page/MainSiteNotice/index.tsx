import React from 'react'
import type { MainSite } from '@/data/holding-page'

/** Only an https link is ever rendered, so a bad value cannot ship a dead or unsafe one. */
function isSafe(url: string): boolean {
  return /^https:\/\/\S+$/i.test(url.trim())
}

/**
 * The notice above the home page of a spare domain whose group has its own main
 * website (see `mainSite` in src/data/holding-page.ts). Like HoldingNotice, it
 * only adds: the page below it, with its own top-level heading, stays whole.
 */
const MainSiteNotice = ({ domain, site }: { domain: string; site: MainSite }) => (
  <div className="aria-font text-[17px] leading-relaxed text-black">
    <div className="bg-[#2a6682] text-white">
      <div className="mx-auto max-w-[1080px] px-5 py-12 md:py-16">
        <p className="font-serif-display text-[24px] font-[600] break-words">{domain}</p>
        <h2 className="mt-4 font-serif-display text-[36px] md:text-[44px] font-[600] leading-tight">
          {site.name}
        </h2>
        <p className="mt-4 max-w-[640px] text-[19px]">{site.about}</p>
        {isSafe(site.url) && (
          <a
            href={site.url}
            className="mt-7 inline-block border-2 border-white bg-white px-5 py-3 font-[600] text-[#2a6682]"
          >
            Go to its main website
          </a>
        )}
      </div>
    </div>

    <div className="mx-auto max-w-[1080px] px-5 py-12">
      <h3 className="font-serif-display text-[28px] font-[600] leading-tight">Its projects</h3>
      <ul className="mt-6 border-t border-gray-300">
        {site.projects.map(({ name, about }) => (
          <li
            key={name}
            className="grid gap-x-6 gap-y-1 border-b border-gray-300 py-4 md:grid-cols-[280px_1fr]"
          >
            <span className="font-[600] text-[#2a6682]">{name}</span>
            <span className="min-w-0 break-words">{about}</span>
          </li>
        ))}
      </ul>
      {isSafe(site.projectsUrl) && (
        <a
          href={site.projectsUrl}
          className="mt-7 inline-block border-2 border-[#2a6682] bg-[#2a6682] px-5 py-3 font-[600] text-white"
        >
          Read about its projects
        </a>
      )}
    </div>
  </div>
)

export default MainSiteNotice
