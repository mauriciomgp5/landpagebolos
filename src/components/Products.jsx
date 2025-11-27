import { useState } from 'react';
import { ShoppingBag, Star, ChevronRight } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function Products() {
  const { data } = useData();
  const { products, categories, siteInfo } = data;
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProducts = activeCategory === 'Todos'
    ? products
    : products.filter(p => p.category === activeCategory);

  const formatPrice = (price, unit) => {
    return `R$ ${price.toFixed(2).replace('.', ',')}${unit === 'kg' ? '/kg' : ''}`;
  };

  return (
    <section id="cardapio" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Nosso Cardápio
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Delícias para todos os gostos
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Cada receita é preparada com ingredientes selecionados e muito carinho
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card group">
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {product.featured && (
                  <div className="absolute top-4 left-4 flex items-center gap-1 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    <Star size={12} fill="currentColor" />
                    Destaque
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-sm bg-primary-100 text-primary-700 px-2 py-1 rounded-full font-medium whitespace-nowrap">
                    {product.category}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary-600">
                    {formatPrice(product.price, product.priceUnit)}
                  </span>
                  <a
                    href={`https://wa.me/${siteInfo.whatsapp}?text=Olá! Gostaria de encomendar: ${product.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-full text-sm font-medium
                             transition-all duration-300 hover:bg-primary-700 hover:shadow-lg"
                  >
                    <ShoppingBag size={16} />
                    Pedir
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href={`https://wa.me/${siteInfo.whatsapp}?text=Olá! Gostaria de ver o cardápio completo.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-600 font-semibold text-lg hover:text-primary-700 transition-colors group"
          >
            Ver cardápio completo
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
