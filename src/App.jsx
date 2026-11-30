import {artistas} from './data/artistas'
import TarjetaArtista from "./components/TarjetaArtista"
import { useState, useEffect } from 'react'
import { sonidos } from './data/sonidos'

function temaInicial() {
  const guardado = localStorage.getItem('tema')
  if (guardado) return guardado === 'oscuro'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function App() {
  const [oscuro, setOscuro] = useState(temaInicial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', oscuro)
    localStorage.setItem('tema', oscuro ? 'oscuro' : 'claro')
  }, [oscuro])

  function cambiarTema() {
    setOscuro(!oscuro)
  }

  return (
    <>
      <header className="border-b-4 border-atlantico bg-nube text-roca dark:border-mar dark:bg-roca dark:text-nube">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 p-4">
          <span className="font-titulo text-lg font-extrabold leading-tight md:text-xl">
            Sonidos de las Islas
          </span>
          <div className="flex items-center gap-2">
            <a
              href="#artistas"
              className="rounded-full bg-platano px-3 py-2 text-sm font-medium text-roca md:px-4 dark:bg-lava"
            >
              Ver artistas
            </a>
            <button
              onClick={cambiarTema}
              aria-label="Cambiar tema"
              className="size-11 cursor-pointer rounded-full text-xl hover:bg-roca/10 dark:hover:bg-nube/10"
            >
              {oscuro ? '☀︎' : '⏾'}
            </button>
          </div>
            
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-seccion lg:grid-cols-2">
        <div>
          <h1 className="font-titulo text-4xl font-extrabold text-roca md:text-6xl lg:text-7xl dark:text-nube">
            La música que suena
            <span className="block text-atlantico dark:text-lava">
              desde el Teide hasta el mar
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl">
            De la tradición de los timples a la escena urbana más fresca: un paseo
            por los artistas que ponen a Canarias en el mapa.
          </p>
          <a
            href="#artistas"
            className="mt-8 inline-block rounded-full bg-platano px-6 py-3 font-medium text-roca dark:bg-lava"
          >
            Descubre los artistas
          </a>
        </div>
        
        <div
          aria-hidden="true"
          className="relative mx-auto aspect-square w-full max-w-sm"
        >
          <div className="absolute inset-0 rounded-full bg-atlantico/90 dark:bg-mar" />
          <div className="absolute right-4 top-4 size-24 rounded-full bg-platano dark:bg-lava md:size-32" />
        </div>

      </section>

      <section id="artistas" className="mx-auto max-w-6xl px-4 pb-seccion">
        <h2 className="mb-8 font-titulo text-3xl font-extrabold md:text-4xl">
          Los artistas
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {artistas.map((artista) => (
            <TarjetaArtista key={artista.id} {...artista} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-seccion">
        <h2 className="mb-8 font-titulo text-3xl font-extrabold md:text-4xl">
          Tres formas de sonar a Canarias
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {sonidos.map((sonido) => (
            <div key={sonido.id} className="border-t-4 border-platano pt-4 dark:border-lava">
              <span className="font-titulo text-4xl font-extrabold text-atlantico dark:text-lava">
                {sonido.numero}
              </span>
              <h3 className="mt-2 font-titulo text-2xl font-extrabold">{sonido.titulo}</h3>
              <p className="mt-2 text-roca/80 dark:text-nube/80">{sonido.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-atlantico text-nube dark:bg-mar">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-seccion md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-md font-titulo text-3xl font-extrabold md:text-4xl">
            ¿Te sabe a poco? Hay mucho más en las islas.
          </h2>
          <a
            href="#artistas"
            className="rounded-full bg-platano px-6 py-3 font-medium text-roca dark:bg-lava"
          >
            Volver a los artistas
          </a>
        </div>
      </section>

      <footer className="border-t border-atlantico/20 dark:border-nube/20">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm md:flex-row md:justify-between">
          <p>© 2026 Sonidos de las Islas</p>
          <p>Hecho con React y Tailwind CSS v4</p>
        </div>
      </footer>
          </>
  )
}
