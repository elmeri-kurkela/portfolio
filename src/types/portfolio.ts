export interface Availability {
  /** Single switch for the whole status feature: fact list, rail and movement. */
  isSeeking: boolean
  label: string
  /** Docked label below 375px. */
  shortLabel: string
  unavailableLabel: string
}

/** The address in two parts, so it never appears as one string in the source. */
export interface EmailAddress {
  user: string
  domain: string
}

export interface ProfileLink {
  label: string
  url: string
}

export interface Profile {
  name: string
  headline: string
  intro: string
  about: string
  contact: string
  focus: string
  location: string
  studying: string
  email: EmailAddress
  links: ProfileLink[]
  availability: Availability
}

export interface Project {
  title: string
  description: string
  year: string
  stack: string[]
  /** Without a url the panel is not a link, for example for a private project. */
  url?: string
}

export interface SectionLink {
  id: string
  label: string
}
