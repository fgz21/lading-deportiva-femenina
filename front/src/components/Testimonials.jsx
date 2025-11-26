import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'María González',
      role: 'Instructora de Yoga',
      content: 'La calidad de la ropa es increíble. Son muy cómodas para mis clases y el diseño es hermoso.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150'
    },
    {
      id: 2,
      name: 'Ana Rodríguez',
      role: 'Corredora Profesional',
      content: 'Los leggings son perfectos para correr. No se transparentan y la compresión es ideal.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
    },
    {
      id: 3,
      name: 'Laura Martínez',
      role: 'CrossFit Athlete',
      content: 'Me encanta la durabilidad de los productos. Soportan mis entrenamientos más intensos.',
      rating: 4,
      image: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150'
    }
  ];

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <section id="testimonios" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Lo que dicen nuestras clientas
          </h2>
          <p className="text-xl text-gray-600">Experiencias reales de mujeres activas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <div className="text-yellow-400 mb-3">
                {renderStars(testimonial.rating)}
              </div>
              <p className="text-gray-600 italic">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;