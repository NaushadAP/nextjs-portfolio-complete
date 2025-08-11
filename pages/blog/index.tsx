import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import { getAllPosts } from '../../lib/mdx'
import Link from 'next/link'

export default function Blog({ posts }:{ posts:{slug:string, frontMatter:any}[] }){
  return (
    <>
      <Nav />
      <main className="container py-8">
        <h1 className="text-2xl font-bold">Blog</h1>
        <ul className="mt-4 space-y-3">
          {posts.map(p => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`}><a className="link">{p.frontMatter.title}</a></Link>
              <div className="text-sm text-slate-500">{p.frontMatter.date}</div>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  )
}

export async function getStaticProps() {
  const posts = await getAllPosts()
  return { props: { posts } }
}
