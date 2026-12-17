import type { Project } from '../types/portfolio'

// The last entry is a placeholder for future work. Add a url to make a panel a link.
export const projects: Project[] = [
  {
    title: 'Taste to Data',
    description:
      'A digital beer tasting form for the campus brewery at Turku University of Applied Sciences, with charts that show the owner the results. Built in a team, where I worked on the form, results view, API and tests.',
    year: '2026',
    stack: [
      'React',
      'TypeScript',
      'Chakra UI',
      'Express',
      'Prisma',
      'PostgreSQL',
    ],
    url: 'https://github.com/elmeri-kurkela/taste_to_data',
  },
  {
    title: 'Comic Bookstore API',
    description:
      'A REST API for a second-hand comic bookstore, built in a team to practise Clean Architecture. I built most of the ordering module and the database setup.',
    year: '2026',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'],
    url: 'https://github.com/elmeri-kurkela/PSA_Groupwork',
  },
  {
    title: 'Project title',
    description: 'Placeholder. One sentence on what it does and who it is for.',
    year: 'Year',
    stack: ['Stack'],
  },
]
