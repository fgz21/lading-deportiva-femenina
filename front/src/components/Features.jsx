import React from 'react';

const Features = () => {
  const features = [
    {
      icon: '🏃‍♀️',
      title: 'Tecnología Deportiva',
      description: 'Materiales de alta calidad que mejoran tu rendimiento'
    },
    {
      icon: '💝',
      title: 'Diseño Femenino',
      description: 'Creado pensando en la anatomía y estilo de la mujer'
    },
    {
      icon: '🌿',
      title: 'Eco-Friendly',
      description: 'Materiales sostenibles y procesos responsables'
    },
    {
      icon: '🚚',
      title: 'Envío Rápido',
      description: 'Recibe tu pedido en 24-48 horas'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Por qué elegirnos
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Combinamos estilo, comodidad y tecnología para tu mejor versión
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;