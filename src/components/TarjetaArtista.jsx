export default function TarjetaArtista({ nombre, estilo, descripcion }) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-atlantico/20 bg-white p-6 shadow-md dark:border-mar dark:bg-roca-claro">
      <span className="self-start rounded-full bg-atlantico px-3 py-1 text-xs font-medium text-nube dark:bg-mar dark:text-nube">
        {estilo}
      </span>
      <h3 className="font-titulo text-2xl font-extrabold text-roca dark:text-nube">{nombre}</h3>
      <p className="text-roca/80 dark:text-nube/80">{descripcion}</p>
    </article>
  )
}