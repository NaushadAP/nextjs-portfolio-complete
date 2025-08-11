import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'

const postsPath = path.join(process.cwd(),'posts')

export async function getPostSlugs() {
  return fs.readdirSync(postsPath).filter(Boolean)
}

export async function getPostBySlug(slug:string) {
  const fullPath = path.join(postsPath, slug)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  const mdxSource = await serialize(content, { scope: data })
  return { frontMatter: data, mdxSource }
}

export async function getAllPosts() {
  const slugs = await getPostSlugs()
  return slugs.map(s => {
    const file = fs.readFileSync(path.join(postsPath, s),'utf8')
    const { data } = matter(file)
    return { slug: s.replace(/\.mdx?$/,'') , frontMatter: data }
  })
}
