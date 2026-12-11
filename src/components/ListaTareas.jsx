import { formatearDuracion } from '../utils/formatearDuracion.js'

function ListaTareas({ tareas, onEliminar }) {
  if (tareas.length === 0) {
    return (
      <p className="lista-vacia">
        No hay tareas visibles. Agrega una nueva o cambia el filtro para ver otras.
      </p>
    )
  }

  return (
    <ul className="tareas-lista">
      {tareas.map((tarea) => (
        <li key={tarea.id} className="tarea-item">
          <div className="tarea-texto">
            <span className="tarea-nombre">{tarea.nombre}</span>
            <span className="tarea-duracion">{formatearDuracion(tarea.duracion)}</span>
          </div>

          <button
            type="button"
            className="eliminar-btn"
            onClick={() => onEliminar(tarea.id)}
            aria-label={`Eliminar ${tarea.nombre}`}
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ListaTareas
