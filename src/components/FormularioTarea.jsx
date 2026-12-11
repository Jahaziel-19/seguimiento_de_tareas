import { useState } from 'react'

function FormularioTarea({ onAgregar }) {
  const [nombre, setNombre] = useState('')
  const [duracion, setDuracion] = useState('')
  const [error, setError] = useState('')

  const manejarEnvio = (evento) => {
    evento.preventDefault()

    const duracionNumerica = Number(duracion)

    if (!nombre.trim()) {
      setError('Escribe el nombre de la tarea.')
      return
    }

    if (!Number.isInteger(duracionNumerica) || duracionNumerica <= 0) {
      setError('La duración debe ser un número entero mayor que 0.')
      return
    }

    onAgregar(nombre.trim(), duracionNumerica)
    setNombre('')
    setDuracion('')
    setError('')
  }

  return (
    <form className="agregar-form" onSubmit={manejarEnvio} noValidate>
      <div className="campo campo--nombre">
        <label htmlFor="nombre-tarea">Tarea</label>
        <input
          id="nombre-tarea"
          type="text"
          value={nombre}
          onChange={(evento) => setNombre(evento.target.value)}
          placeholder="Ej. Estudiar hooks"
        />
      </div>

      <div className="campo">
        <label htmlFor="duracion-tarea">Duración (min)</label>
        <input
          id="duracion-tarea"
          type="number"
          min="1"
          step="1"
          value={duracion}
          onChange={(evento) => setDuracion(evento.target.value)}
          placeholder="45"
        />
      </div>

      <button type="submit" className="agregar-btn">
        Agregar tarea
      </button>

      {error && (
        <p className="error-msg" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}

export default FormularioTarea
