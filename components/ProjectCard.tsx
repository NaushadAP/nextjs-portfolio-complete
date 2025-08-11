import Link from 'next/link'
import { Project } from '../data/projects'

export default function ProjectCard({ p }:{ p:Project }){
  return (
    <article className="p-4 border rounded hover:shadow">
      <div className="text-sm text-slate-500 flex justify-between">
        <div>{p.tech.join(' • ')}</div>
        <div>{p.year}</div>
      </div>
      <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
      <p className="mt-1 text-sm text-slate-600">{p.description}</p>
      <div className="mt-3">
        <Link href={`/projects/${p.id}`}><a className="text-sm font-medium link">Details →</a></Link>
      </div>
    </article>
  )
}
