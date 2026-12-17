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
  about:
    'I am a third-year software engineering student at Turku University of Applied Sciences in Turku, Finland. My focus is full-stack web development, and I work with TypeScript, React, Chakra UI, Prisma ORM, PostgreSQL and REST APIs. Alongside web development, I am interested in agentic AI engineering.',
  contact: 'You can reach me by email.',
}

const seeking = {
  about:
    ' I am looking for an internship where I can apply my full-stack skills and build software as part of a team.',
  contact:
    'If you have an internship in web development, I would be glad to hear from you. ',
}

const { isSeeking } = availability

export const profile: Profile = {
  name: 'Elmeri Kurkela',
  headline: 'Student software developer',
  intro:
    'I build web applications from small, focused parts that work well together.',
  about: `${neutral.about}${isSeeking ? seeking.about : ''}`,
  contact: `${isSeeking ? seeking.contact : ''}${neutral.contact}`,
  focus: 'Full-stack web development',
  location: 'Turku, Finland',
  studying: 'Software engineering, Turku University of Applied Sciences',
  email: { user: 'elmeri18.kurkela', domain: 'gmail.com' },
  links: [
    { label: 'GitHub', url: 'https://github.com/elmeri-kurkela' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/elmeri-kurkela-560a8334a/',
    },
  ],
  availability,
}
