import { useState } from 'react';
import { Save, Image, Eye } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function HeroAdmin() {
  const { data, updateHero } = useData();
  const [form, setForm] = useState(data.hero);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateHero(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl">
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Banner Principal (Hero)</h2>
          <p className="text-gray-500 text-sm mt-1">Configure o banner principal da página inicial</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Preview */}
          <div className="relative rounded-xl overflow-hidden h-64">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${form.backgroundImage})` }}
            >
              <div
                className="absolute inset-0 bg-black"
                style={{ opacity: form.overlayOpacity }}
              />
            </div>
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{form.title}</h3>
              <p className="text-white/80 text-sm max-w-md">{form.subtitle}</p>
              <button type="button" className="mt-4 bg-primary-600 text-white px-6 py-2 rounded-full text-sm font-medium">
                {form.ctaText}
              </button>
            </div>
            <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
              <Eye size={14} />
              Preview
            </div>
          </div>

          {/* Textos */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título Principal
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="Momentos doces merecem bolos especiais"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subtítulo
              </label>
              <textarea
                name="subtitle"
                value={form.subtitle}
                onChange={handleChange}
                rows={2}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                placeholder="Transformamos suas celebrações em memórias inesquecíveis..."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Texto do Botão
                </label>
                <input
                  type="text"
                  name="ctaText"
                  value={form.ctaText}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Ver Cardápio"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Link do Botão
                </label>
                <input
                  type="text"
                  name="ctaLink"
                  value={form.ctaLink}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="#cardapio"
                />
              </div>
            </div>
          </div>

          {/* Imagem de Fundo */}
          <div className="pt-6 border-t">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
              <Image size={20} className="text-primary-600" />
              Imagem de Fundo
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL da Imagem
              </label>
              <input
                type="url"
                name="backgroundImage"
                value={form.backgroundImage}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="https://..."
              />
              <p className="text-gray-500 text-xs mt-2">
                Recomendado: imagem com pelo menos 1920x1080 pixels para melhor qualidade
              </p>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Opacidade do Overlay: {Math.round(form.overlayOpacity * 100)}%
              </label>
              <input
                type="range"
                name="overlayOpacity"
                min="0"
                max="1"
                step="0.1"
                value={form.overlayOpacity}
                onChange={handleChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
              />
              <p className="text-gray-500 text-xs mt-2">
                Ajuste para melhorar a legibilidade do texto sobre a imagem
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6 border-t flex items-center justify-between">
            <p className={`text-sm ${saved ? 'text-green-600' : 'text-transparent'}`}>
              Alterações salvas com sucesso!
            </p>
            <button
              type="submit"
              className="flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold
                       hover:bg-primary-700 transition-colors"
            >
              <Save size={20} />
              Salvar Alterações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
