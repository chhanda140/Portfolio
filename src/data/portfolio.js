export const portfolio = {
  name: 'Chhanda Behera',
  role: 'Full Stack Developer',
  tagline: 'I build fast, scalable web apps — from clean UIs to robust APIs.',
  bio: "I'm a Full Stack Developer who loves turning complex problems into elegant, user-friendly solutions. I work across the entire stack — crafting responsive interfaces with React, building reliable APIs with Node.js, and managing data with PostgreSQL and MongoDB. I'm passionate about writing clean, maintainable code and constantly leveling up through side projects and open-source contributions.",
  email: 'chhandabehera140@gmail.com',
  github: 'https://github.com/chhanda140/',
  linkedin: 'https://www.linkedin.com/in/chhandabehera/',
  resume: '#',

  skills: [
    { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'GraphQL'] },
    { category: 'Database', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma ORM'] },
    { category: 'DevOps & Tools', items: ['Git', 'Docker', 'Vercel', 'GitHub Actions', 'Postman'] },
  ],

  projects: [
    {
      title: 'TaskFlow',
      description:
        'A full-stack Kanban board with real-time drag-and-drop, team collaboration, and role-based access control. Built with WebSockets for live updates.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
      github: 'https://github.com/chhanda140/',
      live: '#',
    },
    {
      title: 'ShopSmart',
      description:
        'A modern e-commerce platform with product catalog, cart management, Stripe payment integration, and a full admin dashboard.',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Prisma'],
      github: 'https://github.com/chhanda140/',
      live: '#',
    },
    {
      title: 'DevBlog',
      description:
        'A developer-focused blogging engine with MDX support, syntax highlighting, tag filtering, and RSS feed generation. Deployed on Vercel.',
      tech: ['Next.js', 'MDX', 'Tailwind CSS', 'Vercel'],
      github: 'https://github.com/chhanda140/',
      live: '#',
    },
  ],
}
