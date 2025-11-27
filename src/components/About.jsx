import { Heart, Leaf, Award, Users } from 'lucide-react';
import { useData } from '../context/DataContext';

const iconMap = {
  heart: Heart,
  leaf: Leaf,
  award: Award,
  users: Users
};

export default function About() {
  const { data } = useData();
  const { about } = data;

  return (
    <section id="sobre" className="py-20 lg:py-32 bg-gradient-decorative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={about.image}
                alt={about.chefName}
                className="w-full h-[500px] object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Chef info card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-xl p-4">
                <p className="font-display text-xl font-semibold text-gray-900">{about.chefName}</p>
                <p className="text-primary-600 font-medium">{about.chefTitle}</p>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-200 rounded-2xl -z-10" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary-200 rounded-full -z-10" />
          </div>

          {/* Content Side */}
          <div>
            <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
              Conheça-nos
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {about.title}
            </h2>
            <p className="text-primary-600 font-medium text-lg mb-6">{about.subtitle}</p>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              {about.description}
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {about.highlights.map((highlight, index) => {
                const IconComponent = iconMap[highlight.icon] || Heart;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="p-3 bg-primary-100 rounded-xl text-primary-600">
                      <IconComponent size={24} />
                    </div>
                    <span className="font-medium text-gray-800">{highlight.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
