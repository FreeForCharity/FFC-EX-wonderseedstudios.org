/**
 * Holding page: a notice above the home page of a domain that has no site.
 *
 * Leave this `null` on a charity's own site; the page then has no notice. Set
 * it on a repository that only holds a domain: the notice says who the domain
 * was registered for and how its original group, or another charity, can ask
 * for it. Everything else the template shows stays exactly as it is.
 *
 * Every value is public. Write only what is confirmed and leave the rest empty:
 * an empty `originalUser`, `appliedOn`, `originalUse`, `lastSeenWorking` or `archiveUrl` is
 * shown as still being confirmed, never guessed. Never write that a group has
 * closed or lost its tax status, and never name or give contact details of the
 * person who registered the domain.
 */
export type MainSiteItem = { name: string; about: string }

export type MainSite = {
  /** The project this domain is for. */
  project: string
  /** Where the project stands, in a word or two, e.g. 'Under development'. */
  status: string
  /** One or two sentences on what a visitor finds here for now. Claim nothing about the project that its group has not said. */
  intro: string
  /** The group's public name. */
  name: string
  /** One line that sums up the group's work, used as a heading. */
  headline: string
  /** What the group does, one short paragraph each. */
  about: readonly string[]
  /** How its programs work. */
  method: readonly MainSiteItem[]
  /** The programs its own site lists. */
  projects: readonly MainSiteItem[]
  /** https address of its main page. */
  url: string
  /** https address where its site lists its projects. */
  projectsUrl: string
  /** https address of its contact page. */
  contactUrl: string
  /** https address where its site introduces its team. */
  teamUrl: string
}

export type HoldingPage = {
  /**
   * Set only when the group has its own main website elsewhere. The page then
   * introduces the project the domain is for and the group behind it, and sends
   * visitors to that site, in place of the on-hold wording and the facts below.
   * Say only what that site itself shows, in plain words of our own.
   */
  mainSite?: MainSite
  /** The bare domain, e.g. `example.org`. */
  domain: string
  /** The group's public name and town. '' while it is not confirmed. */
  originalUser: string
  /**
   * Month and year the group applied to the supporting organization, from its
   * own records. '' while it is not confirmed. The date only: nothing else from
   * an application is public.
   */
  appliedOn: string
  /** One line on what the domain was used for. '' while it is not confirmed. */
  originalUse: string
  /** Month and year the group's own site was last seen working, or ''. */
  lastSeenWorking: string
  /**
   * https URL of ONE saved copy in the Internet Archive that a person has
   * opened and seen to be the group's own content, or ''. Later copies can
   * show spam, a parking page or another owner.
   */
  archiveUrl: string
  /**
   * Whether other charities may ask for the domain. Keep it false while the
   * domain still carries mail, or when the name fits only one group.
   */
  openToOthers: boolean
}

export const holdingPage: HoldingPage | null = {
  mainSite: {
    project: 'WonderSeed Studios',
    status: 'Under development',
    intro:
      "This site is still being built. Until it's ready, the foundation's main website is the place to see its work with young people.",
    name: 'The WonderSeed Foundation',
    headline: 'Emotional skills, built through story and technology',
    about: [
      'The WonderSeed Foundation works with young people who have often carried hard experiences on their own. Its programs help them understand what they feel, stay steady in difficult moments and connect with other people.',
      'A coach leads each program, mixing storytelling, discussion and real-life practice with virtual reality and AI.',
    ],
    method: [
      {
        name: 'Emotional intelligence',
        about:
          'Young people build the skills to know themselves, get through hard moments and find their way back to others.',
      },
      {
        name: 'Virtual reality and AI',
        about:
          'A headset opens new places and tricky situations, where they can practice and try again. AI stays in the background and shows them how skills like empathy and listening are growing.',
      },
      {
        name: 'Storytelling',
        about:
          'Telling their own story helps them make sense of what they have lived through and choose what comes next.',
      },
    ],
    projects: [
      {
        name: 'Express Yourself Program',
        about:
          'Six weeks with young people in custody. It helps them work through what they are carrying and put their story into their own words.',
      },
      {
        name: 'The Belief Program',
        about:
          'For at-risk young people in the city. It helps them see their strengths, grow in confidence and get ready for work.',
      },
      {
        name: 'Mindful Communication',
        about:
          'Teaches young people to listen well, say what they mean and turn an honest talk into a real connection.',
      },
    ],
    url: 'https://wonderseedfoundation.org/',
    projectsUrl: 'https://wonderseedfoundation.org/#programs',
    contactUrl: 'https://wonderseedfoundation.org/contact',
    teamUrl: 'https://wonderseedfoundation.org/team',
  },
  domain: 'wonderseedstudios.org',
  originalUser: 'The WonderSeed Foundation, in Los Angeles, California',
  appliedOn: 'August 2022',
  originalUse: '',
  lastSeenWorking: '',
  archiveUrl: '',
  openToOthers: false,
}
