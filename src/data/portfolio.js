export const portfolio = {
  name: 'Chhanda Behera',
  role: 'Full Stack Developer',
  tagline: 'I build fast, scalable web apps — from clean UIs to robust APIs.',
  bio: "I'm a Full Stack Developer who loves turning complex problems into elegant, user-friendly solutions. I work across the entire stack — crafting responsive interfaces with React, building reliable APIs with Node.js, and managing data with PostgreSQL and MongoDB. I'm passionate about writing clean, maintainable code and constantly leveling up through side projects and open-source contributions.",
  email: 'chhandabehera140@gmail.com',
  github: 'https://github.com/chhanda140/',
  linkedin: 'https://www.linkedin.com/in/chhandabehera/',
  instagram: 'https://www.instagram.com/hey.chhanda/',
  resume: '#',

  skills: [
    { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'GraphQL'] },
    { category: 'Database', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma ORM'] },
    { category: 'DevOps & Tools', items: ['Git', 'Docker', 'Vercel', 'GitHub Actions', 'Postman'] },
  ],

  projects: [
    {
      title: 'School Management Dashboard',
      description:
        'A responsive admin dashboard for managing school data including students, teachers, and classes. Built with Next.js App Router and TypeScript.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      github: 'https://github.com/chhanda140/school-management-dashboard',
      live: '#',
    },
    {
      title: 'Full Stack Web App',
      description:
        'A complete full-stack app with JWT authentication, protected routes, and a dashboard featuring full CRUD operations for leads, tasks, and users.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
      github: 'https://github.com/chhanda140/fullstack-app',
      live: '#',
    },
    {
      title: 'Smart Bookmark App',
      description:
        'A full-stack bookmark manager with Google OAuth, real-time sync across browser tabs via Supabase Realtime, and per-user data isolation using Row Level Security.',
      tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Vercel'],
      github: 'https://github.com/chhanda140/smart-bookmark',
      live: '#',
    },
  ],
}
