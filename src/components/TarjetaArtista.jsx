export default function TarjetaArtista({ nombre, estilo, descripcion }) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-atlantico/20 bg-white p-6 shadow-md">
      <span className="self-start rounded-full bg-atlantico px-3 py-1 text-xs font-medium text-nube">
        {estilo}
      </span>
      <h3 className="font-titulo text-2xl font-extrabold text-roca">{nombre}</h3>
      <p className="text-roca/80">{descripcion}</p>
    </article>
  )
}