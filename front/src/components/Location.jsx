import React from 'react';

const Location = () => {
  return (
    <section id="ubicacion" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Visita Nuestra Tienda
          </h2>
          <p className="text-xl text-gray-600">Ven y conoce nuestra colección en persona</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Información de contacto */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900">Información de Contacto</h3>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <span className="text-pink-500 text-xl">📍</span>
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Dirección</h4>
                  <p className="text-gray-600">CC PLAZA JARDÍN<br /></p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <span className="text-pink-500 text-xl">🕒</span>
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Horario de Atención</h4>
                  <p className="text-gray-600">
                    Lunes a Viernes: 9:00 AM - 8:00 PM<br />
                    Sábados: 10:00 AM - 6:00 PM<br />
                    Domingos: 11:00 AM - 4:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <span className="text-pink-500 text-xl">📞</span>
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Teléfono</h4>
                  <p className="text-gray-600">+58 000 00 00</p>
                </div>
              </div>
            </div>

            <div className="bg-pink-50 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">¡Oferta Especial!</h4>
              <p className="text-gray-600">
                Menciona que vienes desde nuestra página web y recibe un 5% de descuento en tu primera compra en tienda.
              </p>
            </div>
          </div>

          {/* Mapa */}
          <div className="bg-gray-200 rounded-lg overflow-hidden">
            <div className="h-96 w-full flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <span className="text-6xl mb-4 block">🗺️</span>
                <p className="text-gray-600 font-semibold">Mapa interactivo de Google</p>
                <p className="text-gray-500 text-sm mt-2">
                  Aquí se integrará el mapa de Google Maps con la ubicación de la tienda
                </p>
                <button className="mt-4 bg-pink-500 text-white px-6 py-2 rounded hover:bg-pink-600 transition duration-300">
                  Ver en Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;