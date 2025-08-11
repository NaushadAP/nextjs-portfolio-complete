import { GetStaticPaths, GetStaticProps } from 'next'
import { projects, Project } from '../../data/projects'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'

export default function ProjectPage({ project }:{ project:Project }){
  if (!project) return <div>Not found</div>
  return (
    <>
      <Nav />
      <main className="container py-8">
        <h1 className="text-2xl font-bold">{project.title}</h1>
        <div className="text-sm text-slate-500">{project.tech.join(' • ')} • {project.year}</div>
        <p className="mt-4">{project.description}</p>
        <div className="mt-6">
          <h3 className="font-semibold">Responsibilities / Highlights</h3>
          <ul className="list-disc ml-6 mt-2">
            <li>Solution design and architecture</li>
            <li>WSO2 API gateway integration and policies</li>
            <li>CI/CD pipelines and monitoring</li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: projects.map(p => ({ params: { id: p.id } })),
    fallback: false
  }
}
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const p = projects.find(x => x.id === params?.id)
  return { props: { project: p ?? null } }
}
