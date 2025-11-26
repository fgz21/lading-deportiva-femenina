import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-pink-400 mb-4">PUMBAYA</h3>
            <p className="text-gray-300 mb-4 max-w-md">
              Líder en ropa deportiva femenina. Ofrecemos calidad, estilo y comodidad para mujeres activas que buscan lo mejor en moda deportiva.
            </p>
           
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#inicio" className="text-gray-300 hover:text-pink-400">Inicio</a></li>
              <li><a href="#productos" className="text-gray-300 hover:text-pink-400">Productos</a></li>
              <li><a href="#testimonios" className="text-gray-300 hover:text-pink-400">Testimonios</a></li>
              <li><a href="#ubicacion" className="text-gray-300 hover:text-pink-400">Ubicación</a></li>
              <li><a href="#contacto" className="text-gray-300 hover:text-pink-400">Contacto</a></li>
            </ul>
          </div>  
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            © 2025 PUMBAYA. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-pink-400 text-sm">Términos y Condiciones</a>
            <a href="#" className="text-gray-300 hover:text-pink-400 text-sm">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;