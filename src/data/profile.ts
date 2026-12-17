import type { Availability, Profile } from '../types/portfolio'

const availability: Availability = {
  isSeeking: true,
  label: 'Open to internships',
  shortLabel: 'Available',
  unavailableLabel: 'Not currently seeking',
}

// Neutral copy is always shown. Seeking copy is added only while
// availability.isSeeking is true, so one field controls all of it.
const neutral = {
  intro: 'I focus on full-stack web development with TypeScript and React',
  about:
    'I am a third-year software engineering student at Turku University of Applied Sciences in Turku, Finland. My focus is full-stack web development, and I work with TypeScript, React, Chakra UI, Prisma ORM, PostgreSQL and REST APIs.',
  contact: 'You can reach me by email.',
}

const seeking = {
  intro: ', and I am looking for an internship',
  about:
    ' I am looking for an internship and I am open to any kind of company.',
  contact: 'Open to internships at any kind of company. ',
}

const { isSeeking } = availability

export const profile: Profile = {
  name: 'Elmeri Kurkela',
  headline: 'Student software developer',
  intro: `${neutral.intro}${isSeeking ? seeking.intro : ''}.`,
  about: `${neutral.about}${isSeeking ? seeking.about : ''}`,
  contact: `${isSeeking ? seeking.contact : ''}${neutral.contact}`,
  focus: 'Full-stack web development',
  location: 'Turku, Finland',
  studying: 'Software engineering, Turku University of Applied Sciences',
  email: { user: 'elmeri18.kurkela', domain: 'gmail.com' },
  availability,
}
