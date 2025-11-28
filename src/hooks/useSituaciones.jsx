import { useEffect, useState } from 'react'
import {
  actualizarSituacionApi,
  agregarSituacionApi,
  eliminarSituacionApi,
  obtenerSituacionesApi
} from '../api/situaciones'

export function useSituaciones() {
  const [situaciones, setSituaciones] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      const data = await obtenerSituacionesApi()
      setSituaciones(data)
    }
    fetchData()
  }, [])

  const agregarSituacion = async () => {
    if (inputValue.trim()) {
      const nuevaSituacion = await agregarSituacionApi(inputValue)
      if (!nuevaSituacion) {
        setInputValue('')
        return
      }
      setSituaciones((prev) => [...prev, nuevaSituacion])
      setInputValue('')
    }
  }

  const eliminarSituacion = async (id) => {
    const ok = await eliminarSituacionApi(id)
    if (ok) {
      setSituaciones((prev) => prev.filter((prev) => prev._id != id))
    }
  }

  const iniciarEdicion = (situacion) => {
    setEditingId(situacion._id)
    setEditValue(situacion.text)
  }

  const guardarEdicion = async (id) => {
    if (editValue.trim()) {
      const situacionActualizada = await actualizarSituacionApi(id, editValue)
      if (!situacionActualizada) {
        setEditingId(null)
        setEditValue('')
        return
      }
      setSituaciones(
        situaciones.map((s) =>
          s._id === id ? { ...s, text: editValue.trim() } : s 
        )
      )
      setEditingId(null)
      setEditValue('')
    }
  }

  const cancelarEdicion = () => {
    setEditingId(null)
    setEditValue('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      agregarSituacion()
    }
  }

  const handleEditKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      guardarEdicion(id)
    } else if (e.key === 'Escape') {
      cancelarEdicion()
    }
  }

  return {
    situaciones,
    inputValue,
    setInputValue,
    editingId,
    editValue,
    setEditValue,
    agregarSituacion,
    eliminarSituacion,
    iniciarEdicion,
    guardarEdicion,
    cancelarEdicion,
    handleKeyPress,
    handleEditKeyPress
  }
}
