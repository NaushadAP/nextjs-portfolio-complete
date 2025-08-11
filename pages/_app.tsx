import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { ThemeProvider } from '../utils/theme'
import { AnimatePresence, motion } from 'framer-motion'

export default function MyApp({ Component, pageProps, router }: AppProps) {
  return (
    <ThemeProvider>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={router.route} initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-6 }} transition={{ duration:0.25 }}>
          <Component {...pageProps} />
        </motion.div>
      </AnimatePresence>
    </ThemeProvider>
  )
}
