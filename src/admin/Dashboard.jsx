import { Link } from 'react-router-dom';
import { Package, MessageSquare, Eye, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function Dashboard() {
  const { data } = useData();

  const stats = [
    {
      label: 'Produtos Cadastrados',
      value: data.products.length,
      icon: Package,
      color: 'bg-blue-500',
      link: '/admin/products'
    },
    {
      label: 'Depoimentos',
      value: data.testimonials.length,
      icon: MessageSquare,
      color: 'bg-green-500',
      link: '/admin/testimonials'
    },
    {
      label: 'Produtos em Destaque',
      value: data.products.filter(p => p.featured).length,
      icon: Sparkles,
      color: 'bg-yellow-500',
      link: '/admin/products'
    },
    {
      label: 'Categorias',
      value: data.categories.length - 1, // Remove "Todos"
      icon: TrendingUp,
      color: 'bg-purple-500',
      link: '/admin/products'
    },
  ];

  const quickActions = [
    { label: 'Adicionar Produto', link: '/admin/products', icon: Package },
    { label: 'Editar Banner', link: '/admin/hero', icon: Eye },
    { label: 'Alterar Cores', link: '/admin/theme', icon: Sparkles },
    { label: 'Informações', link: '/admin/site-info', icon: MessageSquare },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-6 md:p-8 text-white">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          Bem-vindo ao Painel Admin!
        </h2>
        <p className="text-primary-100 mb-6">
          Gerencie todo o conteúdo do seu site de forma simples e rápida.
        </p>
        <Link
          to="/"
          target="_blank"
          className="inline-flex items-center gap-2 bg-white text-primary-700 px-6 py-3 rounded-xl font-semibold
                   hover:bg-primary-50 transition-colors"
        >
          <Eye size={20} />
          Visualizar Site
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link
              key={index}
              to={stat.link}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white`}>
                  <Icon size={24} />
                </div>
                <ArrowRight size={20} className="text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.link}
                className="flex flex-col items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-primary-50 hover:text-primary-700 transition-colors group"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:shadow group-hover:bg-primary-100 transition-all">
                  <Icon size={24} />
                </div>
                <span className="text-sm font-medium text-center">{action.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Products */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Produtos Recentes</h3>
          <Link to="/admin/products" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            Ver todos
          </Link>
        </div>
        <div className="divide-y">
          {data.products.slice(0, 5).map((product) => (
            <div key={product.id} className="flex items-center gap-4 py-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">{product.name}</p>
                <p className="text-sm text-gray-500">{product.category}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary-600">
                  R$ {product.price.toFixed(2).replace('.', ',')}
                </p>
                <p className="text-xs text-gray-400">/{product.priceUnit}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
