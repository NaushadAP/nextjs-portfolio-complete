import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import { projects } from '../../data/projects'
import ProjectCard from '../../components/ProjectCard'

export default function Projects(){
  return (
    <>
      <Nav />
      <main className="container py-8">
        <h1 className="text-2xl font-bold">Projects</h1>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {projects.map(p => <ProjectCard key={p.id} p={p} />)}
        </div>
      </main>
      <Footer />
    </>
  )
}
