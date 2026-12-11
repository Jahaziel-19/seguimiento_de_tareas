import { useEffect, useMemo, useState } from 'react'
import FormularioTarea from './components/FormularioTarea.jsx'
import ListaTareas from './components/ListaTareas.jsx'
import { useReloj } from './hooks/useReloj.js'
import { formatearDuracion } from './utils/formatearDuracion.js'
import './App.css'

const CLAVE_STORAGE = 'seguimiento-de-tareas'

const TAREAS_INICIALES = [
  { id: 'tarea-inicial-1', nombre: 'Estudiar los hooks de React', duracion: 45 },
  { id: 'tarea-inicial-2', nombre: 'Practicar useEffect', duracion: 60 },
  { id: 'tarea-inicial-3', nombre: 'Repasar useMemo', duracion: 30 },
]

function cargarTareasIniciales() {
  try {
    const guardadas = localStorage.getItem(CLAVE_STORAGE)
    if (!guardadas) return TAREAS_INICIALES

    const parsedas = JSON.parse(guardadas)
    return Array.isArray(parsedas) ? parsedas : TAREAS_INICIALES
  } catch {
    return TAREAS_INICIALES
  }
}

function App() {
  const [tareas, setTareas] = useState(cargarTareasIniciales)
  const [filtro, setFiltro] = useState('todas')
  const ahora = useReloj()

  const resumen = useMemo(() => {
    console.log('Calculando tiempo total...')

    const tiempoTotalMinutos = tareas.reduce((total, tarea) => total + tarea.duracion, 0)

    return {
      tiempoTotalMinutos,
      tiempoTotalHoras: (tiempoTotalMinutos / 60).toFixed(2),
      promedioMinutos:
        tareas.length === 0
          ? 0
          : Math.round(tiempoTotalMinutos / tareas.length),
      cantidadTareas: tareas.length,
    }
  }, [tareas])

  const tareasVisibles = useMemo(() => {
    if (filtro === 'cortas') return tareas.filter((tarea) => tarea.duracion < 60)
    if (filtro === 'largas') return tareas.filter((tarea) => tarea.duracion >= 60)
    return tareas
  }, [tareas, filtro])

  useEffect(() => {
    document.title = `Seguimiento de Tareas · ${formatearDuracion(resumen.tiempoTotalMinutos)} (${resumen.tiempoTotalMinutos} min)`
  }, [resumen.tiempoTotalMinutos])

  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(tareas))
  }, [tareas])

  const agregarTarea = (nombre, duracion) => {
    const nuevaTarea = {
      id: crypto.randomUUID?.() ?? `tarea-${Date.now()}`,
      nombre,
      duracion,
    }
    setTareas((tareasPrevias) => [...tareasPrevias, nuevaTarea])
  }

  const eliminarTarea = (id) => {
    setTareas((tareasPrevias) => tareasPrevias.filter((tarea) => tarea.id !== id))
  }

  const eliminarTodas = () => {
    setTareas([])
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <span className="eyebrow">Workshop · useEffect + useMemo</span>
        <h1>⏱️ Seguimiento de Tareas</h1>
        <p className="app-subtitle">
          Agrega tareas con su duración y observa el tiempo total. El reloj obliga a
          re-renderizar cada segundo, pero los totales solo se recalculan cuando cambian
          las tareas.
        </p>

        <div className="reloj" aria-label="Hora actual">
          <p className="reloj-hora">
            {ahora.toLocaleTimeString('es-MX', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })}
          </p>
          <p className="reloj-fecha">
            {ahora.toLocaleDateString('es-MX', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>
      </header>

      <section className="panel">
        <FormularioTarea onAgregar={agregarTarea} />

        <div className="resumen" aria-live="polite">
          <div>
            <span className="resumen-etiqueta">Tiempo total</span>
            <p className="resumen-total">
              {formatearDuracion(resumen.tiempoTotalMinutos)}
              <span className="resumen-detalle">
                {' '}
                ({resumen.tiempoTotalMinutos} min · {resumen.tiempoTotalHoras} h)
              </span>
            </p>
          </div>
        </div>

        <div className="toolbar">
          <div className="stats">
            <span>
              Tareas: <strong>{resumen.cantidadTareas}</strong>
            </span>
            <span>
              Promedio: <strong>{formatearDuracion(resumen.promedioMinutos)}</strong>
            </span>
            <span>
              Visibles: <strong>{tareasVisibles.length}</strong>
            </span>
          </div>

          <label className="filtro">
            Filtrar por duración
            <select value={filtro} onChange={(evento) => setFiltro(evento.target.value)}>
              <option value="todas">Todas</option>
              <option value="cortas">Menos de 1 hora</option>
              <option value="largas">1 hora o más</option>
            </select>
          </label>
        </div>

        <ListaTareas tareas={tareasVisibles} onEliminar={eliminarTarea} />

        <div className="acciones-lista">
          <button
            type="button"
            className="accion-btn accion-btn--peligro"
            onClick={eliminarTodas}
            disabled={tareas.length === 0}
          >
            Eliminar todas
          </button>
        </div>
      </section>

      <p className="nota-hooks">
        Abre la consola del navegador: verás «Calculando tiempo total...» solo al agregar
        o eliminar tareas. Aunque el reloj re-renderiza cada segundo, <code>useMemo</code>{' '}
        no vuelve a calcular porque <code>tareas</code> no cambió. En desarrollo,{' '}
        <code>StrictMode</code> puede mostrar el mensaje duplicado.
      </p>
    </main>
  )
}

export default App
