import toast from 'react-hot-toast'
import { axiosInstance } from '../lib/axios'

export const obtenerSituacionesApi = async () => {
  try {
    const resp = await axiosInstance.get('/messages')
    toast.success('Situaciones traidas correctamente')
    return resp.data.data
  } catch (error) {
    console.log('ERROR en obtenerSituaciones')
    console.log(error)
    toast.success('No se pudieron obtener las situaciones que te embolaron')
    return []
  }
}

export const agregarSituacionApi = async (situacion) => {
  try {
    const resp = await axiosInstance.post('/messages', { text: situacion })
    toast.success('Situación agregada correctamente')
    return resp.data.data
  } catch (error) {
    console.log('ERROR en agregarSituacion')
    console.log(error)
    toast.error('No se pudo agregar la situación que te emboló')
    return false
  }
}

export const eliminarSituacionApi = async (id) => {
  try {
    await axiosInstance.delete(`/messages/${id}`)
    toast.success('Situación eliminada correctamente')
    return true
  } catch (error) {
    console.log('ERROR en eliminarSituacion')
    console.log(error)
    toast.error('No se pudo eliminar la situación que te emboló')
    return false
  }
}

export const actualizarSituacionApi = async (id, text) => {
  try {
    const resp = await axiosInstance.put(`/messages/${id}`, {text})
    toast.success('Situación actualizada correctamente')
    return resp.data.data
  } catch (error) {
    console.log('ERROR en actualizarSituacion')
    console.log(error)
    toast.error('No se pudo actualizar la situación que te emboló')
    return false
  }
}
