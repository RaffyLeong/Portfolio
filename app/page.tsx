export default function Home() {
  return (
    <main className="min-h-screen px-6 py-12 sm:px-12 md:px-20 lg:px-32 max-w-3xl mx-auto">
      {/* Name */}
      <h1 className="text-2xl sm:text-2xl font-semibold tracking-tight mb-4" style={{ color: 'hsl(150, 40%, 55%)' }}>
        Raffy Leong
      </h1>

      {/* Tagline */}
      <p className="text-base mb-16" style={{ color: 'hsl(0, 0%, 65%)' }}>
        self-taught developer building products people actually use.
      </p>

      {/* About */}
      <section className="mb-16">
        <h2 className="text-sm uppercase tracking-widest mb-6" style={{ color: 'hsl(0, 0%, 45%)' }}>
          about
        </h2>
        <p className="text-[15px] leading-relaxed" style={{ color: 'hsl(0, 0%, 65%)' }}>
          i&apos;m a self-taught developer with a product mindset. At a young age, I have always been passionate about
          design. Having a background and degree in furniture and product design, with the skills and knowledge of a designer, 
          I have an advantage of seeing the user needs to produce a more user-friendly experience. 
          My goal is to build products real people use, not just portfolio pieces.
        </p>
      </section>

      {/* Projects */}
      <section className="mb-16">
        <h2 className="text-sm uppercase tracking-widest mb-6" style={{ color: 'hsl(0, 0%, 45%)' }}>
          projects
        </h2>
        <div className="space-y-6">
          {/* Projects 1 - Zentic (Beta) */}
          <TimelineEntry year="2026">
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline inline-flex items-center gap-0.5"
              style={{ color: 'hsl(150, 40%, 55%)' }}
            >
              Zentic (Beta)
              <span aria-hidden="true" className="text-[0.7em] opacity-70">↗</span>
            </a>
            , a property comparison tool that helps house hunters choose between properties with side by side comparisons, pros/cons, and highlighted differences.
            <br />
            <span style={{ color: 'hsl(0, 0%, 45%)' }}>React · Next.js · TypeScript · PostgreSQL(Neon) · Tailwind CSS · Prisma · Vercel</span>
          </TimelineEntry>
          {/* Projects 2 - Job Post Analyzer */}
          <TimelineEntry year="2025">
            <a
              href="https://job-analyzer.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline inline-flex items-center gap-0.5"
              style={{ color: 'hsl(150, 40%, 55%)' }}
            >
              Job Post Analyzer
              <span aria-hidden="true" className="text-[0.7em] opacity-70">↗</span>
            </a>
            , A React application that analyzes job descriptions against your profile with a 4-step workflow, providing detailed match percentages and actionable insights.
            <br />
            <span style={{ color: 'hsl(0, 0%, 45%)' }}>React · node.js · TypeScript · MongoDB · Tailwind CSS · Render · Netlify</span>
          </TimelineEntry>
          {/* Projects 3 - Relocation Bridge*/}
          <TimelineEntry year="2025">
            <a
              href="https://relocation-bridge.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline inline-flex items-center gap-0.5"
              style={{ color: 'hsl(150, 40%, 55%)' }}
            >
              Relocation Bridge
              <span aria-hidden="true" className="text-[0.7em] opacity-70">↗</span>
            </a>
            , helps professionals compare relocation costs, salaries, and visa options when moving from Asia to the UK. Built with a 4-step workflow providing personalized financial insights based on real data.
            <br />
            <span style={{ color: 'hsl(0, 0%, 45%)' }}>React · TypeScript · Node.js · Express · MongoDB · Tailwind CSS · Render · Netlify</span>
          </TimelineEntry>
          {/* Projects 4 - HeHe Studio */}
          <TimelineEntry year="2025">
            <a
              href="https://hehestudio.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline inline-flex items-center gap-0.5"
              style={{ color: 'hsl(150, 40%, 55%)' }}
            >
              HeHe Studio (Client Project)
              <span aria-hidden="true" className="text-[0.7em] opacity-70">↗</span>
            </a>
            , A custom-designed portfolio website built for a freelance client to showcase creative work and services.
            <br />
            <span style={{ color: 'hsl(0, 0%, 45%)' }}>React · TypeScript · Tailwind CSS · Netlify Deployment</span>
          </TimelineEntry>
        </div>
      </section>

      {/* Experience */}
      <section className="mb-16">
        <h2 className="text-sm uppercase tracking-widest mb-6" style={{ color: 'hsl(0, 0%, 45%)' }}>
          experience
        </h2>
        <div className="space-y-6">
          {/* Experience - Macau Pass */}
          <TimelineEntry year="2025-2026">
            Junior Product manager at {''}
            <a href="#" className="hover:underline" style={{ color: 'hsl(150, 40%, 55%)' }}>
              Macau Pass
            </a>
            .
            <br />
            <span style={{ color: 'hsl(0, 0%, 50%)' }}>Bridged product and engineering teams by translating user stories into technical specs, reducing sprint planning overhead 15%.</span>
          </TimelineEntry>
          {/* Experience - China Railway Group */}
          <TimelineEntry year="2022 - 2024">
            Junior BIM Engineer at{' '}
            <a href="#" className="hover:underline" style={{ color: 'hsl(150, 40%, 55%)' }}>
              China Railway Group Limited - Macau, China
            </a>
            .
            <br />
            <span style={{ color: 'hsl(0, 0%, 50%)' }}>Coordinated cross-functional teams across large-scale infrastructure engineering projects.</span>
          </TimelineEntry>
        </div>
      </section>

      {/* Contact / Social Links */}
      <section className="mb-20">
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
          <a href="https://github.com/RaffyLeong" style={{ color: 'hsl(150, 40%, 55%)' }} className="hover:underline">
            Github
          </a>
          <a href="https://www.linkedin.com/in/ka-fong-leong/" style={{ color: 'hsl(150, 40%, 55%)' }} className="hover:underline">
            Linkedin
          </a>
          <a href="raffy36249@gmail.com" style={{ color: 'hsl(150, 40%, 55%)' }} className="hover:underline">
            Email
          </a>
        </div>
      </section>
    </main>
  )
}

function TimelineEntry({ year, children }: { year: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-6 sm:gap-10">
      <span
        className="text-[15px] font-medium shrink-0 w-16 sm:w-24 text-right tabular-nums whitespace-nowrap"
        style={{ color: 'hsl(0, 0%, 85%)' }}
      >
        {year}
      </span>
      <p className="text-[15px] leading-relaxed" style={{ color: 'hsl(0, 0%, 65%)' }}>
        {children}
      </p>
    </div>
  )
}
