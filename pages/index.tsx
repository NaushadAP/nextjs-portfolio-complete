import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import Link from 'next/link'
import { useEffect } from 'react'

export default function Home(){
  useEffect(() => {
    const fills = document.querySelectorAll<HTMLElement>('.skill-fill')
    fills.forEach(el => {
      const pct = el.dataset.pct ?? '0'
      requestAnimationFrame(() => el.style.width = pct + '%')
    })
  }, [])

  const skills = [
    { name:'MERN (React, Node, Express, MongoDB)', pct:95 },
    { name:'Laravel (PHP)', pct:88 },
    { name:'WSO2 (API Manager)', pct:85 },
    { name:'Solution Architecture', pct:95 },
    { name:'Scrum Master / Agile', pct:90 },
    { name:'CI/CD, Docker, Kubernetes', pct:80 },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="container flex-1">
        <section className="grid md:grid-cols-2 gap-8 items-center py-8">
          <div>
            <h1 className="text-3xl font-extrabold">Naushad Punjani</h1>
            <p className="mt-2 text-slate-600">Solution Architect • Scrum Master • MERN & Laravel Engineer • WSO2 Specialist</p>
            <div className="mt-4 flex gap-3">
              <a href="#projects" className="px-4 py-2 bg-slate-900 text-white rounded">Selected Work</a>
              <a href="/resume.pdf" className="px-4 py-2 border rounded">Download Resume</a>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-40 h-40 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-2xl font-bold dark:from-slate-700 dark:to-slate-800">NP</div>
          </div>
        </section>

        <section id="skills" className="py-6">
          <h2 className="text-xl font-semibold">Core skills</h2>
          <div className="mt-4 grid gap-3">
            {skills.map(s => (
              <div key={s.name}>
                <div className="flex justify-between text-sm">
                  <div>{s.name}</div>
                  <div className="text-slate-500">{s.pct}%</div>
                </div>
                <div className="skill-track mt-2">
                  <div className="skill-fill bg-sky-600" data-pct={s.pct}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="py-6">
          <h2 className="text-xl font-semibold">Selected projects</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map(p => <ProjectCard key={p.id} p={p} />)}
          </div>
          <div className="mt-4">
            <Link href="/projects"><a className="link">See all projects →</a></Link>
          </div>
        </section>

        <section id="blog" className="py-6">
          <h2 className="text-xl font-semibold">Latest posts</h2>
          <div className="mt-4">
            <Link href="/blog/hello"><a className="link">Hello — sample MDX post</a></Link>
          </div>
        </section>

        <section id="contact" className="py-6">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-slate-600">Open to consulting, senior engineering and architecture roles. Or send a message:</p>

          <form action="/api/contact" method="post" className="mt-4 max-w-xl">
            <div className="grid gap-3">
              <input name="name" placeholder="Your name" className="input" required />
              <input name="email" type="email" placeholder="Email" className="input" required />
              <input name="subject" placeholder="Subject" className="input" />
              <textarea name="message" placeholder="Message" rows={6} className="input" required />
              <div>
                <button type="submit" className="px-4 py-2 bg-slate-900 text-white rounded">Send message</button>
              </div>
            </div>
          </form>
        </section>
      </main>

      <Footer />
      <style jsx>{`
        .input { width:100%; padding:.6rem; border:1px solid #e6e7ee; border-radius:.4rem; }
      `}</style>
    </div>
  )
}
