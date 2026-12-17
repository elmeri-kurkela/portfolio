import type { Profile } from '../types/portfolio'

export const profile: Profile = {
  name: 'Elmeri Kurkela',
  headline: 'Student software developer',
  intro:
    'I focus on web development with TypeScript and React, and I am looking for an internship.',
  about:
    'I am a third-year software engineering student at Turku University of Applied Sciences in Turku, Finland. My focus is web development, and I work with TypeScript, React, Chakra UI, Prisma ORM, PostgreSQL and REST APIs. I am looking for an internship and I am open to any kind of company.',
  focus: 'Web development',
  location: 'Turku, Finland',
  studying: 'Software engineering, Turku University of Applied Sciences',
  email: { user: 'elmeri18.kurkela', domain: 'gmail.com' },
  availability: {
    isSeeking: true,
    label: 'Open to internships',
    shortLabel: 'Available',
    unavailableLabel: 'Not currently seeking',
  },
}
