import React from 'react'
import type { MainSite, MainSiteItem } from '@/data/holding-page'
import { inter, playfairDisplay } from '@/lib/main-site-fonts'
import SeedlingScene from './SeedlingScene'

/** Only an https link is ever rendered, so a bad value cannot ship a dead or unsafe one. */
export function isSafe(url: string): boolean {
  return /^https:\/\/\S+$/i.test(url.trim())
}

// The theme fonts read these two variables, so pointing them at the main
// website's typefaces restyles everything inside, the Team section included.
const themeFonts = {
  '--font-faustina': 'var(--font-playfair-display)',
  '--font-open-sans': 'var(--font-inter)',
} as React.CSSProperties

/** The colors and type of the group's main website, for what the home page shows above the footer. */
export const MainSiteTheme = ({ children }: { children: React.ReactNode }) => (
  <div
    className={`${playfairDisplay.variable} ${inter.variable} bg-[#14121b] text-white`}
    style={themeFonts}
  >
    {children}
  </div>
)

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8cd42f]'

export const MainSiteLink = ({
  href,
  solid = false,
  children,
}: {
  href: string
  solid?: boolean
  children: React.ReactNode
}) =>
  isSafe(href) ? (
    <a
      href={href}
      className={`inline-block rounded-xl border-2 px-6 py-3.5 text-[17px] font-[600] ${focusRing} ${
        solid
          ? 'border-[#8cd42f] bg-[#8cd42f] text-[#14121b] hover:border-[#a6e24b] hover:bg-[#a6e24b]'
          : 'border-white/45 text-white hover:border-white'
      }`}
    >
      {children}
    </a>
  ) : null

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[14px] font-[600] tracking-[0.22em] text-[#8cd42f] uppercase">{children}</p>
)

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mt-4 font-serif-display text-[34px] leading-[1.15] font-[400] md:text-[46px]">
    {children}
  </h3>
)

const container = 'mx-auto max-w-[1180px] px-5 md:px-8'

const Steps = ({ items }: { items: readonly MainSiteItem[] }) => (
  <ol className="mt-10 grid gap-10 lg:grid-cols-3">
    {items.map(({ name, about }, i) => (
      <li key={name} className="border-t-2 border-[#8cd42f] pt-5">
        <span aria-hidden="true" className="text-[14px] font-[600] text-[#8cd42f]">
          {String(i + 1).padStart(2, '0')}
        </span>
        <h4 className="mt-2 font-serif-display text-[26px] leading-tight">{name}</h4>
        <p className="mt-3 text-[#d5d2de]">{about}</p>
      </li>
    ))}
  </ol>
)

const Programs = ({ items }: { items: readonly MainSiteItem[] }) => (
  <ul className="mt-10 grid gap-6 lg:grid-cols-3">
    {items.map(({ name, about }) => (
      <li key={name} className="rounded-2xl border border-white/15 bg-[#1d1a29] p-7">
        <h4 className="font-serif-display text-[26px] leading-tight text-[#8cd42f]">{name}</h4>
        <p className="mt-3 text-[#d5d2de]">{about}</p>
      </li>
    ))}
  </ul>
)

/**
 * The notice above the home page of a spare domain whose group has its own main
 * website (see `mainSite` in src/data/holding-page.ts). Like HoldingNotice, it
 * only adds: the Team section, with its own top-level heading, and the full
 * footer stay below it.
 */
const MainSiteNotice = ({ domain, site }: { domain: string; site: MainSite }) => (
  <div className="aria-font text-[18px] leading-relaxed">
    <div className="relative overflow-hidden lg:flex lg:min-h-[720px] lg:items-center">
      <div className={`${container} relative z-10 w-full pt-14 pb-6 lg:py-24`}>
        <div className="max-w-[560px]">
          <Eyebrow>A project of {site.name}</Eyebrow>
          <h2 className="mt-5 font-serif-display text-[48px] leading-[1.05] font-[400] md:text-[72px]">
            {site.project}
          </h2>
          <p className="mt-6 inline-block rounded-full border border-[#e9b43c] px-4 py-1.5 text-[16px] font-[600] text-[#f3c65d]">
            {site.status}
          </p>
          <p className="mt-6 text-[19px]">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <MainSiteLink href={site.url} solid>
              Go to the main website
            </MainSiteLink>
            <MainSiteLink href={site.projectsUrl}>See its programs</MainSiteLink>
          </div>
          <p className="mt-8 text-[16px] break-words text-[#d5d2de]">{domain}</p>
        </div>
      </div>
      <SeedlingScene className="block h-[300px] w-full lg:absolute lg:inset-0 lg:h-full" />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-to-r from-[#14121b] via-[#14121b]/75 via-40% to-transparent to-65% lg:block"
      />
    </div>

    <div className={`${container} py-16 lg:grid lg:grid-cols-2 lg:gap-16 lg:py-24`}>
      <div>
        <Eyebrow>Who is behind it</Eyebrow>
        <SectionHeading>{site.headline}</SectionHeading>
      </div>
      <div className="mt-6 space-y-5 text-[19px] lg:mt-9">
        {site.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>

    <div className="bg-[#1a1725]">
      <div className={`${container} py-16 lg:py-24`}>
        <Eyebrow>Its method</Eyebrow>
        <SectionHeading>How its programs work</SectionHeading>
        <Steps items={site.method} />
      </div>
    </div>

    <div className={`${container} py-16 lg:py-24`}>
      <Eyebrow>What it runs today</Eyebrow>
      <SectionHeading>Its programs</SectionHeading>
      <Programs items={site.projects} />
      <div className="mt-10 flex flex-wrap gap-4">
        <MainSiteLink href={site.projectsUrl} solid>
          Read about its programs
        </MainSiteLink>
        <MainSiteLink href={site.contactUrl}>Contact the foundation</MainSiteLink>
      </div>
    </div>
  </div>
)

export default MainSiteNotice
