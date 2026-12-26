import React from 'react'
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import RootPage from '../../src/app/page'
import MainSiteNotice from '../../src/components/home-page/MainSiteNotice'
import type { HoldingPage, MainSite } from '../../src/data/holding-page'

// This repository's own setting must not decide what these tests see.
jest.mock('@/data/holding-page', () => ({ holdingPage: null }))
const data = jest.requireMock('@/data/holding-page') as { holdingPage: HoldingPage | null }

expect.extend(toHaveNoViolations)

const site: MainSite = {
  name: 'Example Pantry',
  about: 'A food pantry in Springfield.',
  url: 'https://pantry.example/',
  projectsUrl: 'https://pantry.example/projects',
  projects: [
    { name: 'Weekend meals', about: 'Meals for school children.' },
    { name: 'Garden', about: 'Fresh vegetables.' },
  ],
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
  it('links the main website and the projects, and names each project', () => {
    render(<MainSiteNotice domain="example.org" site={site} />)
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull()
    expect(screen.getByRole('link', { name: 'Go to its main website' })).toHaveAttribute(
      'href',
      site.url
    )
    expect(screen.getByRole('link', { name: 'Read about its projects' })).toHaveAttribute(
      'href',
      site.projectsUrl
    )
    for (const project of site.projects) {
      expect(screen.getByText(project.name)).toBeInTheDocument()
      expect(screen.getByText(project.about)).toBeInTheDocument()
    }
  })

  it.each(['http://pantry.example/', 'javascript:alert(1)', ''])('does not link %s', (url) => {
    render(<MainSiteNotice domain="example.org" site={{ ...site, url, projectsUrl: url }} />)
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
    expect(screen.getByRole('link', { name: 'Go to its main website' })).toBeInTheDocument()
    expect(screen.queryByText('This web address is on hold')).toBeNull()
    expect(screen.queryByText('Claim this name')).toBeNull()
    expect(container.querySelector('#team')).not.toBeNull()
  })

  it('keeps the on-hold wording when there is no main website', () => {
    data.holdingPage = { ...page, mainSite: undefined }
    render(<RootPage />)
    expect(screen.getByText('This web address is on hold')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Go to its main website' })).toBeNull()
  })
})
