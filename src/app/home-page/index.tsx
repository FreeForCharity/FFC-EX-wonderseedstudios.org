import React from 'react'
import HoldingNotice from '@/components/home-page/HoldingNotice'
import MainSiteNotice, { MainSiteTheme } from '@/components/home-page/MainSiteNotice'
import TheFreeForCharityTeam from '@/components/home-page/TheFreeForCharityTeam'
import { holdingPage } from '@/data/holding-page'

const index = () => {
  // A repository that only holds a domain adds a notice above the usual page.
  // When the group has a main website, the notice introduces the project and the
  // group in that site's own style, and the Team section takes the same style.
  if (holdingPage?.mainSite) {
    return (
      <MainSiteTheme>
        <MainSiteNotice domain={holdingPage.domain} site={holdingPage.mainSite} />
        <TheFreeForCharityTeam mainSite={holdingPage.mainSite} />
      </MainSiteTheme>
    )
  }

  return (
    <div>
      {holdingPage && <HoldingNotice page={holdingPage} />}
      <TheFreeForCharityTeam />
    </div>
  )
}

export default index
