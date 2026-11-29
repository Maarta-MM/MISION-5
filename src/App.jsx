import {artistas} from './data/artistas'
import TarjetaArtista from "./components/TarjetaArtista"

export default function App() {
  return (
    <>
      <header className="border-b-4 border-atlantico bg-nube text-roca">
        <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
          <span className="font-titulo text-xl font-extrabold">
            Sonidos de las Islas
          </span>
          <a
            href="#artistas"
            className="rounded-full bg-platano px-4 py-2 text-sm font-medium text-roca"
          >
            Ver artistas
          </a>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-seccion">
        <h1 className="font-titulo text-4xl font-extrabold text-roca md:text-6xl lg:text-7xl">
          La música que suena
          <span className="block text-platano"> desde el Teide hasta el mar</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg md:text-xl">
          De la tradición de los timples a la escena urbana más fresca: un paseo
          por los artistas que ponen a Canarias en el mapa.
        </p>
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
    </>
  )
}
