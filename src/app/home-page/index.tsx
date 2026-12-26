import React from 'react'
import HoldingNotice from '@/components/home-page/HoldingNotice'
import MainSiteNotice from '@/components/home-page/MainSiteNotice'
import TheFreeForCharityTeam from '@/components/home-page/TheFreeForCharityTeam'
import { holdingPage } from '@/data/holding-page'

const index = () => {
  return (
    <div>
      {/* A repository that only holds a domain adds a notice above the usual page:
          the way to the group's main website when it has one, else the on-hold facts. */}
      {holdingPage &&
        (holdingPage.mainSite ? (
          <MainSiteNotice domain={holdingPage.domain} site={holdingPage.mainSite} />
        ) : (
          <HoldingNotice page={holdingPage} />
        ))}
      <TheFreeForCharityTeam />
    </div>
  )
}

export default index
