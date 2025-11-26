import React from 'react';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Imagen de fondo mejorada */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/70 to-purple-600/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
      </div>

      {/* Contenido principal */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
        <div className="text-center">
          {/* Badge de oferta especial - Más llamativo */}
          <div className="inline-flex items-center bg-white text-pink-600 px-6 py-3 rounded-full font-bold text-lg mb-8 shadow-lg animate-pulse">
            🏷️ OFERTA ESPECIAL: <span className="ml-2 text-purple-600">5% OFF en tu primera compra</span>
          </div>

          {/* Headline principal - Manteniendo PUMBAYA pero mejorado */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-none">
            <span className="block text-white drop-shadow-2xl">PUMBAYA</span>
          </h1>

          {/* Subtítulo destacado */}
          <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Ropa Deportiva & Traje de Baño
            </h2>
          </div>

          {/* Descripción mejorada */}
          <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto leading-relaxed font-medium text-white drop-shadow-lg">
            Descubre la colección exclusiva de <span className="font-bold text-white">ropa deportiva y trajes de baño</span> 
            {' '}diseñados para realzar tu belleza y potenciar tu rendimiento.
          </p>

          {/* Beneficios en grid visual */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="text-2xl mb-2">✓</div>
              <p className="font-semibold text-white">De casa a la colección</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="text-2xl mb-2">✓</div>
              <p className="font-semibold text-white">Materiales premium</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="text-2xl mb-2">✓</div>
              <p className="font-semibold text-white">Diseños únicos</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="text-2xl mb-2">✓</div>
              <p className="font-semibold text-white">Envíos rápidos</p>
            </div>
          </div>

          {/* CTA mejorado visualmente */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <a
              href="#productos"
              className="group inline-flex items-center justify-center bg-white text-pink-600 px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl min-w-[250px]"
            >
              <span className="mr-3">🛍️</span>
              Descubrir Colección
              <span className="ml-3 group-hover:translate-x-2 transition-transform duration-300">→</span>
            </a>
            
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center border-2 border-white text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white hover:text-pink-600 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm min-w-[250px]"
            >
              <span className="mr-3">💬</span>
              Asesoría Personalizada
            </a>
          </div>

          {/* Social proof mejorado */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto border border-white/20">
            <div className="flex items-center justify-center space-x-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full border-2 border-white shadow-lg"></div>
                ))}
              </div>
              <div className="text-left">
                <p className="font-bold text-white text-lg">+500 clientas satisfechas</p>
                <p className="text-white/80 text-sm">Únete a nuestra comunidad</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator mejorado */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <a href="#productos" className="group flex flex-col items-center text-white hover:text-pink-300 transition-all duration-300">
          <span className="text-sm font-semibold mb-2 opacity-80 group-hover:opacity-100">Descubre más</span>
          <div className="animate-bounce group-hover:animate-none group-hover:translate-y-1 transition-transform duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;