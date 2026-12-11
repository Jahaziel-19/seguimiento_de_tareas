# Seguimiento de Tareas

Workshop de React para aprender los hooks **`useEffect`** y **`useMemo`**:
una aplicación sencilla que registra tareas con su duración en minutos y
calcula el tiempo total dedicado, **solo cuando las tareas cambian**.

## Cómo ejecutar

```bash
npm install
npm run dev
```

Luego abre la dirección que muestra Vite (normalmente `http://localhost:5173`).

Otros comandos:

```bash
npm run lint    # oxlint
npm run build   # build de producción
```

## Qué hace la app

- Formulario para agregar una tarea con nombre y duración en minutos
  (con validación: nombre obligatorio y duración entera mayor que 0).
- Lista de tareas con su duración formateada (`45 min`, `1 h`, `1 h 30 min`),
  botón para eliminar cada una y botón para eliminar todas.
- Resumen con tiempo total (minutos y horas), cantidad de tareas y promedio.
- Filtro por duración: todas, menos de 1 hora, o 1 hora o más.
- Reloj en vivo en la cabecera, título de la pestaña actualizado con el total
  y persistencia en `localStorage` (las tareas sobreviven a recargar la página).

## `useEffect`: efectos secundarios

| Efecto | Dónde | Dependencias | Qué hace |
| --- | --- | --- | --- |
| Reloj | `src/hooks/useReloj.js` (hook personalizado) | `[]` | Crea un `setInterval` de 1 segundo y lo limpia con `clearInterval` al desmontar |
| Título del documento | `src/App.jsx` | `[resumen.tiempoTotalMinutos]` | Actualiza `document.title` con el total cada vez que cambia |
| Persistencia | `src/App.jsx` | `[tareas]` | Guarda las tareas en `localStorage` en cada cambio |

La limpieza (`return () => clearInterval(...)`) es la parte clave del reloj:
sin ella, cada montaje dejaría un intervalo activo.

## `useMemo`: cálculos innecesarios fuera

| Memo | Dónde | Dependencias | Qué calcula |
| --- | --- | --- | --- |
| `resumen` | `src/App.jsx` | `[tareas]` | Tiempo total en minutos y horas, promedio y cantidad de tareas |
| `tareasVisibles` | `src/App.jsx` | `[tareas, filtro]` | La lista filtrada según el desplegable de duración |

El comprobante es la consola: dentro del primer `useMemo` hay un
`console.log('Calculando tiempo total...')`. Aunque el reloj provoca un
re-render por segundo, ese mensaje **solo aparece al agregar o eliminar
tareas**, porque en los demás casos React reutiliza el valor memorizado.
(En desarrollo, `StrictMode` puede ejecutar el cálculo y los efectos dos
veces; es el comportamiento esperado en modo desarrollo.)

## Experimento sugerido

1. Abre la consola del navegador y deja correr la app unos segundos: la hora
   cambia cada segundo, pero «Calculando tiempo total...» no se repite.
2. Agrega una tarea: el cálculo se ejecuta de nuevo, el total sube y el
   título de la pestaña se actualiza.
3. Cambia el filtro de duración: la lista visible cambia, pero el total
   general no se recalcula (el total siempre se calcula sobre todas las tareas).
4. Recarga la página: las tareas siguen ahí gracias a `localStorage`.
5. Elimina todas las tareas y vuelve a agregar una: el total vuelve a 0 y
   luego suma solo la nueva.

## Nota sobre el gist del workshop

El código base del gist llamaba `calcularTiempoTotal` a la función guardada
por `useMemo` y luego intentaba invocarla como función
(`calcularTiempoTotal()`), lo que lanzaría un error porque `useMemo` devuelve
el **valor** calculado (un número), no una función. En este proyecto el valor
se llama `resumen.tiempoTotalMinutos` y se usa directamente, igual que en el gist.

## Estructura

```
src/
  App.jsx                      estado, useEffect y useMemo principales
  App.css / index.css          estilos
  main.jsx                     punto de entrada
  components/
    FormularioTarea.jsx        formulario de alta con validación
    ListaTareas.jsx            lista de tareas con botón eliminar
  hooks/
    useReloj.js                hook personalizado: fecha/hora actual cada segundo
  utils/
    formatearDuracion.js       minutos -> «1 h 30 min»
```

## Desafíos adicionales del gist incluidos

- ✅ Filtro de tareas por duración.
- ✅ Persistencia con `localStorage`.
- ✅ Estilización con CSS (layout responsive).
- ✅ Hook personalizado (`useReloj`).
