import { Contacto } from '@/components/Contacto'
import { Esquemas } from '@/components/Esquemas'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Nosotros } from '@/components/Nosotros'
import { Proceso } from '@/components/Proceso'

export default function App() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-50 rounded-full bg-gold px-5 py-3 font-semibold text-brand-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <Nosotros />
        <Esquemas />
        <Proceso />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
