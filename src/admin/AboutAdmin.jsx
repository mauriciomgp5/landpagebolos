import { useState } from 'react';
import { Save, Plus, Trash2, Heart, Leaf, Award, Users } from 'lucide-react';
import { useData } from '../context/DataContext';

const iconOptions = [
  { value: 'heart', label: 'Coração', icon: Heart },
  { value: 'leaf', label: 'Folha', icon: Leaf },
  { value: 'award', label: 'Prêmio', icon: Award },
  { value: 'users', label: 'Usuários', icon: Users },
];

export default function AboutAdmin() {
  const { data, updateAbout } = useData();
  const [form, setForm] = useState(data.about);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleHighlightChange = (index, field, value) => {
    const newHighlights = [...form.highlights];
    newHighlights[index] = { ...newHighlights[index], [field]: value };
    setForm(prev => ({ ...prev, highlights: newHighlights }));
  };

  const addHighlight = () => {
    if (form.highlights.length < 6) {
      setForm(prev => ({
        ...prev,
        highlights: [...prev.highlights, { icon: 'heart', text: '' }]
      }));
    }
  };

  const removeHighlight = (index) => {
    setForm(prev => ({
      ...prev,
      highlights: prev.highlights.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateAbout(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl">
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Seção "Sobre Nós"</h2>
          <p className="text-gray-500 text-sm mt-1">Configure a seção que conta a história da sua confeitaria</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Textos Principais */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título da Seção
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="Nossa História"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subtítulo
              </label>
              <input
                type="text"
                name="subtitle"
                value={form.subtitle}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="Tradição e carinho em cada fatia"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descrição
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                placeholder="Conte a história da sua confeitaria..."
              />
            </div>
          </div>

          {/* Informações do Chef */}
          <div className="pt-6 border-t">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Informações do(a) Chef</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do(a) Chef
                </label>
                <input
                  type="text"
                  name="chefName"
                  value={form.chefName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Maria Silva"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cargo/Título
                </label>
                <input
                  type="text"
                  name="chefTitle"
                  value={form.chefTitle}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Chef Confeiteira"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL da Foto
                </label>
                <input
                  type="url"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="https://..."
                />
              </div>
            </div>

            {/* Preview da Imagem */}
            {form.image && (
              <div className="mt-4">
                <img
                  src={form.image}
                  alt="Preview"
                  className="w-40 h-40 object-cover rounded-xl"
                />
              </div>
            )}
          </div>

          {/* Destaques */}
          <div className="pt-6 border-t">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Destaques</h3>
              {form.highlights.length < 6 && (
                <button
                  type="button"
                  onClick={addHighlight}
                  className="flex items-center gap-1 text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  <Plus size={16} />
                  Adicionar
                </button>
              )}
            </div>

            <div className="space-y-3">
              {form.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <select
                    value={highlight.icon}
                    onChange={(e) => handleHighlightChange(index, 'icon', e.target.value)}
                    className="px-3 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    {iconOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={highlight.text}
                    onChange={(e) => handleHighlightChange(index, 'text', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Texto do destaque"
                  />
                  {form.highlights.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeHighlight(index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              ))}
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
