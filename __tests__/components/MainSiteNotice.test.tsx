import React from 'react'
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import RootPage from '../../src/app/page'
import MainSiteNotice from '../../src/components/home-page/MainSiteNotice'
import { team } from '../../src/data/team'
import type { HoldingPage, MainSite } from '../../src/data/holding-page'

// This repository's own setting must not decide what these tests see.
jest.mock('@/data/holding-page', () => ({ holdingPage: null }))
const data = jest.requireMock('@/data/holding-page') as { holdingPage: HoldingPage | null }

expect.extend(toHaveNoViolations)

const site: MainSite = {
  project: 'Example Kitchen',
  status: 'Under development',
  intro: 'This site is still being built.',
  name: 'Example Pantry',
  headline: 'Food for every family',
  about: ['A food pantry in Springfield.', 'Open to everyone.'],
  method: [{ name: 'Collect', about: 'Food comes from local farms.' }],
  projects: [
    { name: 'Weekend meals', about: 'Meals for school children.' },
    { name: 'Garden', about: 'Fresh vegetables.' },
  ],
  url: 'https://pantry.example/',
  projectsUrl: 'https://pantry.example/projects',
  contactUrl: 'https://pantry.example/contact',
  teamUrl: 'https://pantry.example/team',
}

const page: HoldingPage = {
  mainSite: site,
  domain: 'example.org',
  originalUser: 'Example Pantry, in Springfield, Ohio',
  appliedOn: 'June 2023',
  originalUse: '',
  lastSeenWorking: '',
  archiveUrl: '',
  openToOthers: false,
}

describe('MainSiteNotice', () => {
  it('names the project, says where it stands and introduces the group', () => {
    render(<MainSiteNotice domain="example.org" site={site} />)
    // The Team section below it holds the page's only top-level heading.
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: site.project })).toBeInTheDocument()
    expect(screen.getByText(site.status)).toBeInTheDocument()
    expect(screen.getByText(site.intro)).toBeInTheDocument()
    for (const paragraph of site.about) expect(screen.getByText(paragraph)).toBeInTheDocument()
    for (const { name, about } of [...site.method, ...site.projects]) {
      expect(screen.getByRole('heading', { level: 4, name })).toBeInTheDocument()
      expect(screen.getByText(about)).toBeInTheDocument()
    }
  })

  it('links the main website, its programs and its contact page', () => {
    render(<MainSiteNotice domain="example.org" site={site} />)
    const links = [
      ['Go to the main website', site.url],
      ['See its programs', site.projectsUrl],
      ['Read about its programs', site.projectsUrl],
      ['Contact the foundation', site.contactUrl],
    ]
    for (const [name, href] of links) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href)
    }
  })

  it.each(['http://pantry.example/', 'javascript:alert(1)', ''])('does not link %s', (url) => {
    render(
      <MainSiteNotice
        domain="example.org"
        site={{ ...site, url, projectsUrl: url, contactUrl: url }}
      />
    )
    expect(screen.queryByRole('link')).toBeNull()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<MainSiteNotice domain="example.org" site={site} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('the home page of a domain whose group has a main website', () => {
  afterEach(() => {
    data.holdingPage = null
  })

  it('replaces the on-hold wording and keeps the rest of the page', () => {
    data.holdingPage = page
    const { container } = render(<RootPage />)
    expect(screen.getByRole('link', { name: 'Go to the main website' })).toBeInTheDocument()
    expect(screen.queryByText('This web address is on hold')).toBeNull()
    expect(screen.queryByText('Claim this name')).toBeNull()
    expect(container.querySelector('#team')).not.toBeNull()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('points an empty roster to the team page there, and only to a safe address', () => {
    data.holdingPage = page
    const { unmount } = render(<RootPage />)
    const names = team.length === 0 ? 1 : 0
    expect(screen.queryAllByRole('link', { name: 'Meet the team' })).toHaveLength(names)
    unmount()

    data.holdingPage = { ...page, mainSite: { ...site, teamUrl: 'http://pantry.example/team' } }
    render(<RootPage />)
    expect(screen.queryByRole('link', { name: 'Meet the team' })).toBeNull()
  })

  it('has no accessibility violations', async () => {
    data.holdingPage = page
    const { container } = render(<RootPage />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('keeps the on-hold wording when there is no main website', () => {
    data.holdingPage = { ...page, mainSite: undefined }
    render(<RootPage />)
    expect(screen.getByText('This web address is on hold')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Go to the main website' })).toBeNull()
  })
})
