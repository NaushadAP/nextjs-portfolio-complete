export default function Footer(){
  return (
    <footer className="border-t mt-12 dark:border-slate-800">
      <div className="container flex justify-between py-6 text-sm text-slate-500">
        <div>© {new Date().getFullYear()} Naushad Punjani</div>
        <div>Built with Next.js • Inspired by Josh W. Comeau</div>
      </div>
    </footer>
  )
}
