import React from 'react';
import tecnologias from '@/app/data/tecnologias.json';

interface TecnoInterface   {
    "title": string,
    "image": string,
    "description": string,
    "rating": number
  }

export default function Page() {

  const listaTecnologias = JSON.parse(JSON.stringify(tecnologias));

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Tecnologias Exploradas
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {listaTecnologias.map((tecnologia:TecnoInterface, index:number) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition"
          >
            <img
              src={`/images/${tecnologia.image}`}
              alt={tecnologia.title}
              className="w-16 h-16 object-contain mb-4 mx-auto"
            />

            <h3 className="text-xl font-semibold text-gray-800 text-center mb-2">
              {tecnologia.title}
            </h3>

            <p className="text-gray-600 text-sm text-center mb-4">
              {tecnologia.description}
            </p>

            <p className="text-yellow-500 font-medium text-center">
              Rating: {tecnologia.rating}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}