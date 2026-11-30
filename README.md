# MISION 5
## Uso de la IA - Claude

Tema oscuro, prompt: "como puedo hacer un boton que pase toda la pagina de un modo claro a un modo oscuro con tailwindcss"

Esto es lo que me devolvió la IA:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

```jsx
import { useState, useEffect } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(
    () => localStorage.theme === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.theme = dark ? 'dark' : 'light'
  }, [dark])

  return (
    <button
      onClick={() => setDark(!dark)}
      className="rounded-lg bg-gray-200 px-4 py-2 dark:bg-gray-700 dark:text-white"
    >
      {dark ? '☀️ Claro' : '🌙 Oscuro'}
    </button>
  )
}
```

Mi siguiente pregunta a esta fue como funcionaba lo del css, que significaba. Yo logré entender que la línea significa que se aplica "dark" cuando un elemento o su ancestro tenga clase dark. O sea, cuando al final del className de un elemento con todo los colores, las fuentes y espaciados se pone dark: y el color que quieres que tenga cuando cambias al tema oscuro. 

Como se podrá comparar y comprobar yo decidí hacerlo un poco más segmentado, lo que la IA me dió como una funcion entera, yo la introduje en App.jsx separando la función que hay dentro del useState para que se guarde el tema en el local storage. Aparte de mantener mi código en español.

Bloque decorativo.

Como no sabía que hacer para hacer más interesante la página le pedí a la IA que me generara algo ilustrativo que pudiera insertar. prompt: "hazme algo sencillo que pueda meter como toque ilustrativo en un proyecto de tailwindcss de canarias"

```js
<div
    aria-hidden="true"
    className="relative mx-auto aspect-square w-full max-w-sm"
>
    <div className="absolute inset-0 rounded-full bg-atlantico/90 dark:bg-mar" />
    <div className="absolute right-4 top-4 size-24 rounded-full bg-platano dark:bg-lava md:size-32" />
</div>
```

Me generó esto y no lo cambié mucho más, son dos circulos superpuestos, uno más grande que el otro representando el mar y el sol, o la lava en caso del modo oscuro, de las islas.

## Autopsia

Decidí utilizar el color plátano como acento dentro de mi página web. Si que es verdad que una persona normal puede ver perfectamente el color contra un fondo blanco tal vez podría haber usado otro color. Esta decisión la tomé teniendo en cuenta los colores de la bandera de las islas blanca, azul y amarilla, mientras que la decisión de los colores de la versión oscura la decidí cogiendo los mismos colores pero aclarandolos o oscureciendolos como vi oportuno, el blanco se convirtió en ese color roca para el fondo especialmente, el azul en uno más claro para un mayor contraste y finalmente el amarillo por un color más anaranjado para representar de forma simbólica la lava.

Otra cosa que hay en mi código es la repetición de las clases. Por ejemplo los botones son siempre iguales (a excepción del del modo oscuro) y sus className también, por lo tanto podría haber sacado un componente de ahí para evitar la duplicación de código y que fuera más fácil de manejar cada vez que quisiera cambiarlo.