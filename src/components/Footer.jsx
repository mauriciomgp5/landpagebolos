import { Heart } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function Footer() {
  const { data } = useData();
  const { siteInfo } = data;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-600/20 rounded-xl">
              <img src={siteInfo.logo} alt={siteInfo.name} className="h-8 w-8" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold">{siteInfo.name}</p>
              <p className="text-gray-400 text-sm">{siteInfo.slogan}</p>
            </div>
          </div>

          {/* Quick Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#inicio" className="text-gray-400 hover:text-primary-400 transition-colors">Início</a>
            <a href="#sobre" className="text-gray-400 hover:text-primary-400 transition-colors">Sobre</a>
            <a href="#cardapio" className="text-gray-400 hover:text-primary-400 transition-colors">Cardápio</a>
            <a href="#depoimentos" className="text-gray-400 hover:text-primary-400 transition-colors">Depoimentos</a>
            <a href="#contato" className="text-gray-400 hover:text-primary-400 transition-colors">Contato</a>
          </nav>

          {/* Copyright */}
          <p className="text-gray-500 text-sm flex items-center gap-1">
            © {currentYear} {siteInfo.name}. Feito com
            <Heart size={14} className="text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
