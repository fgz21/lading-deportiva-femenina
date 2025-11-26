import React from 'react';

const Products = () => {
  const products = [
    {
      id: 1,
      name: 'Set Deportivo Rosa',
      category: 'Conjuntos',
      price: '$30.900',
      image: 'https://images.unsplash.com/photo-1591362090889-6cc4ee3d4944?w=500&h=600&fit=crop',
      featured: true,
      colors: ['#ec4899', '#f472b6', '#f9a8d4']
    },
    {
      id: 2,
      name: 'Leggings Compresoras',
      category: 'Leggings',
      price: '$30.900',
      image: 'https://images.unsplash.com/photo-1591362532844-6f2ba36b7f1c?w=500&h=600&fit=crop',
      colors: ['#1f2937', '#4b5563', '#6b7280']
    },
    {
      id: 3,
      name: 'Top Deportivo Negro',
      category: 'Tops',
      price: '$30.900',
      image: 'https://images.unsplash.com/photo-1583873335068-1c5c37b58c1c?w=500&h=600&fit=crop',
      colors: ['#000000', '#374151', '#4b5563']
    },
    {
      id: 4,
      name: 'Short Deportivo',
      category: 'Shorts',
      price: '$30.900',
      image: 'https://images.unsplash.com/photo-1591362532844-6f2ba36b7f1c?w=500&h=600&fit=crop',
      colors: ['#7e22ce', '#a855f7', '#c084fc']
    },
    {
      id: 5,
      name: 'Bikini Deportivo',
      category: 'Trajes de Baño',
      price: '$35.900',
      image: 'https://images.unsplash.com/photo-1581338834647-b0fb40704e21?w=500&h=600&fit=crop',
      featured: true,
      colors: ['#dc2626', '#ea580c', '#d97706']
    },
    {
      id: 6,
      name: 'Top Deportivo Azul',
      category: 'Tops',
      price: '$28.900',
      image: 'https://images.unsplash.com/photo-1583873335068-1c5c37b58c1c?w=500&h=600&fit=crop',
      colors: ['#1d4ed8', '#2563eb', '#3b82f6']
    },
    {
      id: 7,
      name: 'Set Deportivo Verde',
      category: 'Conjuntos',
      price: '$32.900',
      image: 'https://images.unsplash.com/photo-1591362090889-6cc4ee3d4944?w=500&h=600&fit=crop',
      colors: ['#059669', '#10b981', '#34d399']
    },
    {
      id: 8,
      name: 'Leggings Transpirables',
      category: 'Leggings',
      price: '$31.900',
      image: 'https://images.unsplash.com/photo-1591362532844-6f2ba36b7f1c?w=500&h=600&fit=crop',
      colors: ['#7c2d12', '#92400e', '#b45309']
    }
  ];

  return (
    <section id="productos" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header mejorado */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4">
            🏷️ 5% OFF en tu primera compra
          </div>
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Nuestra Colección
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Descubre nuestra exclusiva línea de <span className="font-semibold text-pink-600">ropa deportiva y trajes de baño</span> 
            {' '}diseñados para realzar tu belleza
          </p>
        </div>

        {/* Grid de productos mejorado */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-pink-200"
            >
              {/* Imagen del producto */}
              <div className="relative overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col space-y-2">
                  {product.featured && (
                    <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      ⭐ Destacado
                    </span>
                  )}
                  <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
                    {product.category}
                  </span>
                </div>

                {/* Overlay de hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-300"></div>
              </div>

              {/* Información del producto */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-pink-600 transition duration-300">
                  {product.name}
                </h3>
                
                {/* Colores disponibles */}
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-sm text-gray-500">Colores:</span>
                  <div className="flex space-x-1">
                    {product.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-4 h-4 rounded-full border border-gray-300"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Precio y CTA - Botón ajustado */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-black text-pink-600">{product.price}</span>
                    <div className="flex items-center space-x-1 mt-1">
                      <span className="text-green-600 text-sm font-semibold">✓ Envío gratis</span>
                    </div>
                  </div>
                  <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-300 transform group-hover:scale-105 shadow-md hover:shadow-lg text-sm">
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA final mejorado */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-black mb-4">
              ¿No encuentras lo que buscas?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Explora nuestro catálogo completo con +50 productos exclusivos
            </p>
            <button className="bg-white text-pink-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              📚 Ver Catálogo Completo
            </button>
          </div>

          {/* Beneficios adicionales */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
              <div className="text-2xl mb-3">🚚</div>
              <h4 className="font-bold text-gray-900 mb-2">Envío en 24h</h4>
              <p className="text-gray-600 text-sm">Recibe tu pedido al día siguiente</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
              <div className="text-2xl mb-3">↩️</div>
              <h4 className="font-bold text-gray-900 mb-2">Devolución fácil</h4>
              <p className="text-gray-600 text-sm">30 días para cambiar tu producto</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
              <div className="text-2xl mb-3">💳</div>
              <h4 className="font-bold text-gray-900 mb-2">Pago seguro</h4>
              <p className="text-gray-600 text-sm">Transacciones 100% protegidas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;