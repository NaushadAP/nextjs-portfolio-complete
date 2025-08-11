import Link from 'next/link'
import { useTheme } from '../utils/theme'

export default function Nav(){
  const { theme, toggle } = useTheme()
  return (
    <header className="border-b dark:border-slate-800">
      <div className="container flex items-center justify-between py-4">
        <Link href="/"><a className="font-bold">Naushad Punjani</a></Link>
        <nav className="flex items-center gap-4">
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#experience" className="hover:underline">Experience</a>
          <a href="#skills" className="hover:underline">Skills</a>
          <a href="#blog" className="hover:underline">Blog</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <button onClick={toggle} aria-label="Toggle theme" className="ml-2 px-3 py-1 border rounded">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </nav>
      </div>
    </header>
  )
}
