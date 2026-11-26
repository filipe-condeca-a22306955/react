'use client'

import { useState, useEffect } from 'react'

export default function ContadorPage() {

  const [count, setCount] = useState(() => {
    let valorGuardado;
    try {
      valorGuardado=localStorage.getItem('count')
    } catch (error) {
      valorGuardado=0
    }

    return Number(valorGuardado)
})


//   const [carregado, setCarregado] = useState(false)

//   useEffect(() => {
//     const valorGuardado = localStorage.getItem('count')

//     if (valorGuardado !== null) {
//       setCount(Number(valorGuardado))
//     }

//     setCarregado(true)
//   }, [])

  useEffect(() => {
    // // if (carregado) {
      localStorage.setItem('count', String(count))
    // }
  }, [count])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-md text-center">

        <h2 className={`text-2xl font-bold mb-6 ${
        count >= 0 && count <= 3
            ? 'text-red-500'
            : count >= 4 && count <= 7
            ? 'text-yellow-500'
            : count >= 8 && count <= 10
            ? 'text-green-500'
            : 'text-gray-800'
        }`}>
        Contador: {count}
        </h2>

        <div className="flex gap-3">

          <button
            onClick={() => setCount(count + 2)}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
          >
            +2
          </button>

          <button
            onClick={() => setCount(count - 2)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            -2
          </button>

          <button
            onClick={() => setCount(0)}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition"
          >
            Reset
          </button>

        </div>
      </div>
    </div>
  )
}