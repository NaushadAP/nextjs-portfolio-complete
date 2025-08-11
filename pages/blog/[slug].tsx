import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import { getPostBySlug, getPostSlugs } from '../../lib/mdx'
import { MDXRemote } from 'next-mdx-remote'

export default function Post({ frontMatter, mdxSource }:{ frontMatter:any, mdxSource:any }){
  return (
    <>
      <Nav />
      <main className="container py-8">
        <h1 className="text-2xl font-bold">{frontMatter.title}</h1>
        <div className="text-sm text-slate-500">{frontMatter.date}</div>
        <article className="prose dark:prose-invert mt-6">
          <MDXRemote {...mdxSource} />
        </article>
      </main>
      <Footer />
    </>
  )
}

export async function getStaticPaths() {
  const slugs = await getPostSlugs()
  return { paths: slugs.map(s => ({ params: { slug: s.replace(/\.mdx?$/,'') } })), fallback:false }
}

export async function getStaticProps({ params }:{ params:any }) {
  const { frontMatter, mdxSource } = await getPostBySlug(params.slug + '.mdx')
  return { props: { frontMatter, mdxSource } }
}
