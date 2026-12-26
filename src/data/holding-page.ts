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
export type MainSite = {
  /** The group's public name. */
  name: string
  /** One sentence on what the group does. */
  about: string
  /** https address of its main page. */
  url: string
  /** https address where its site lists its projects. */
  projectsUrl: string
  projects: readonly { name: string; about: string }[]
}

export type HoldingPage = {
  /**
   * Set only when the group has its own main website elsewhere. The page then
   * sends visitors there, with a short list of what the group runs, in place of
   * the on-hold wording and the facts below. List only what that site itself
   * shows, in plain words.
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
    name: 'The WonderSeed Foundation',
    about:
      'The foundation helps young people build emotional intelligence, using storytelling, virtual reality and AI.',
    url: 'https://wonderseedfoundation.org/',
    projectsUrl: 'https://wonderseedfoundation.org/#programs',
    projects: [
      {
        name: 'Express Yourself Program',
        about:
          'Six weeks with young people in custody, helping them put their own story into words.',
      },
      {
        name: 'The Belief Program',
        about: 'Helps at-risk young people in the city build confidence and get ready for work.',
      },
      {
        name: 'Mindful Communication',
        about: 'Teaches young people to listen, say what they mean and connect with others.',
      },
    ],
  },
  domain: 'wonderseedstudios.org',
  originalUser: 'The WonderSeed Foundation, in Encino, California',
  appliedOn: 'August 2022',
  originalUse: '',
  lastSeenWorking: '',
  archiveUrl: '',
  openToOthers: false,
}
