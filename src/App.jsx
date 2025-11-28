import './App.css'

import { Toaster } from 'react-hot-toast'
import { Trash2, Edit2 ,Plus } from 'lucide-react'
import Title from './components/Title'
import { useSituaciones } from './hooks/useSituaciones'

function App() {
  const {
    situaciones,
    inputValue,
    setInputValue,
    agregarSituacion,
    eliminarSituacion,
    iniciarEdicion,
    editingId,
    editValue,
    setEditValue,
    guardarEdicion,
    cancelarEdicion,
    handleKeyPress,
    handleEditKeyPress
  } = useSituaciones()


  return (
    <>
      <div className='relative h-screen w-full flex flex-col justify-center items-center'>
        {/* Fondo con imagen */}
        <img
          src='/frustrated-woman.jpg'
          alt='Background'
          className='absolute inset-0 w-full h-full object-cover opacity-80 z-0'
        />

        <div className='absolute inset-0 bg-linear-to-b from-black/40 via-black/80 to-black/95 z-10' />

        <div className='relative z-20 gap-7 flex flex-col items-center justify-center h-full w-3/4 max-w-4xl'>
          <Title />
          <div className='flex gap-4 w-full'>
            <input
              type='text'
              placeholder='Escribe lo que te molestó...'
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className='flex-1 h-12 px-3 rounded-md border border-red-600 bg-gray-900 text-white placeholder:text-gray-400 text-base focus:outline-none focus:ring-2 focus:ring-red-600'
            />

            <button
              onClick={agregarSituacion}
              className='flex items-center h-12 px-6 rounded-md bg-red-600 hover:bg-red-700 text-white text-base font-medium'
            >
              <Plus className='w-5 h-5 mr-2' />
              Agregar
            </button>
          </div>

          {/* Lista de situaciones */}
          <div className='space-y-3 w-full flex flex-col justify-start items-center overflow-y-auto max-h-[50vh] scrollbar-hidden'>
            {situaciones.length === 0 ? (
              <div className='rounded-lg bg-gray-800 border-2 border-gray-600 w-1/2'>
                <div className='py-12 text-center'>
                  <p className='text-white'>
                    Aún no hay nada que te haya embolado hoy. ¡Qué bien!
                  </p>
                </div>
              </div>
            ) : (
              situaciones.map((situacion) => (
                <div
                  key={situacion._id}
                  className='rounded-lg bg-gray-900 border-2 border-gray-500 hover:border-red-700 transition-colors w-3/4'
                >
                  <div className='p-4'>
                    {editingId === situacion._id ? (
                      <div className='flex gap-2'>
                        <input
                          type='text'
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onKeyDown={(e) => handleEditKeyPress(e, situacion._id)}
                          className='flex-1 rounded-md text-white border-none bg-gray-700 px-3 py-2 focus:outline-none'
                          autoFocus
                        />
                        <button
                          onClick={() => guardarEdicion(situacion._id)}
                          className='px-3 py-2 rounded-md bg-green-600 hover:bg-green-700 text-white text-sm font-medium'
                        >
                          Guardar
                        </button>
                        <button
                          onClick={cancelarEdicion}
                          className='px-3 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 text-sm font-medium'
                        >
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <div className='flex items-center justify-between gap-4'>
                        <div className='flex-1 flex flex-col'>
                          <p className='flex-1 text-white text-xl leading-relaxed'>
                            {situacion.text}
                          </p>
                          <p className='text-white/50'>
                            {situacion.updatedAt.split('T')[0]}
                          </p>
                        </div>
                        <div className='flex gap-2'>
                          <button
                            onClick={() => iniciarEdicion(situacion)}
                            className='h-9 w-9 flex items-center justify-center rounded-md text-blue-600 hover:text-blue-800 hover:bg-blue-100'
                          >
                            <Edit2 className='w-4 h-4' />
                          </button>
                          <button
                            onClick={() => eliminarSituacion(situacion._id)}
                            className='h-9 w-9 flex items-center justify-center rounded-md text-red-600 hover:text-red-800 hover:bg-red-100'
                          >
                            <Trash2 className='w-4 h-4' />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Contador */}
          {situaciones.length > 0 && (
            <div className='text-center mt-4'>
              <p className='text-sm text-gray-500'>
                {situaciones.length}{' '}
                {situaciones.length === 1 ? 'situación' : 'situaciones'}{' '}
                registrada
                {situaciones.length === 1 ? '' : 's'}
              </p>
            </div>
          )}
        </div>
      </div>
      <Toaster
        position='top-center'
        reverseOrder={false}
      />
    </>
  )
}

export default App
