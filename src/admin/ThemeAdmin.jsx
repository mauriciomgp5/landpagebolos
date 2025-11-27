import { useState, useEffect } from 'react';
import { Save, Palette, RotateCcw } from 'lucide-react';
import { useData } from '../context/DataContext';

const colorPresets = [
  {
    name: 'Dourado Elegante',
    primary: '#ca8a04',
    secondary: '#ec4899',
    accent: '#b8704f'
  },
  {
    name: 'Rosa Delicado',
    primary: '#ec4899',
    secondary: '#a855f7',
    accent: '#f472b6'
  },
  {
    name: 'Chocolate',
    primary: '#92400e',
    secondary: '#b45309',
    accent: '#78350f'
  },
  {
    name: 'Menta Fresca',
    primary: '#059669',
    secondary: '#0891b2',
    accent: '#047857'
  },
  {
    name: 'Lavanda',
    primary: '#7c3aed',
    secondary: '#a855f7',
    accent: '#8b5cf6'
  },
  {
    name: 'Vermelho Clássico',
    primary: '#dc2626',
    secondary: '#f97316',
    accent: '#b91c1c'
  }
];

function hexToHSL(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

function generateColorShades(hex) {
  const { h, s } = hexToHSL(hex);
  return {
    50: `hsl(${h}, ${s}%, 97%)`,
    100: `hsl(${h}, ${s}%, 94%)`,
    200: `hsl(${h}, ${s}%, 86%)`,
    300: `hsl(${h}, ${s}%, 74%)`,
    400: `hsl(${h}, ${s}%, 60%)`,
    500: `hsl(${h}, ${s}%, 50%)`,
    600: `hsl(${h}, ${s}%, 42%)`,
    700: `hsl(${h}, ${s}%, 35%)`,
    800: `hsl(${h}, ${s}%, 28%)`,
    900: `hsl(${h}, ${s}%, 22%)`,
  };
}

export default function ThemeAdmin() {
  const { data, updateTheme } = useData();
  const [form, setForm] = useState(data.theme);
  const [saved, setSaved] = useState(false);

  const applyTheme = (theme) => {
    const root = document.documentElement;

    ['primary', 'secondary', 'accent'].forEach((colorName) => {
      const shades = generateColorShades(theme[`${colorName}Color`]);
      Object.entries(shades).forEach(([shade, value]) => {
        root.style.setProperty(`--${colorName}-${shade}`, value);
      });
    });
  };

  useEffect(() => {
    applyTheme(form);
  }, [form]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const applyPreset = (preset) => {
    setForm({
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateTheme(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const resetTheme = () => {
    const defaultTheme = colorPresets[0];
    setForm({
      primaryColor: defaultTheme.primary,
      secondaryColor: defaultTheme.secondary,
      accentColor: defaultTheme.accent
    });
  };

  return (
    <div className="max-w-4xl">
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Tema e Cores</h2>
          <p className="text-gray-500 text-sm mt-1">Personalize as cores do seu site</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-8">
          {/* Presets */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
              <Palette size={20} className="text-primary-600" />
              Temas Prontos
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {colorPresets.map((preset, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary-400 transition-colors text-left group"
                >
                  <div className="flex gap-2 mb-2">
                    <div
                      className="w-6 h-6 rounded-full shadow-sm"
                      style={{ backgroundColor: preset.primary }}
                    />
                    <div
                      className="w-6 h-6 rounded-full shadow-sm"
                      style={{ backgroundColor: preset.secondary }}
                    />
                    <div
                      className="w-6 h-6 rounded-full shadow-sm"
                      style={{ backgroundColor: preset.accent }}
                    />
                  </div>
                  <p className="text-sm font-medium text-gray-700 group-hover:text-primary-600">
                    {preset.name}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Colors */}
          <div className="pt-6 border-t">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Cores Personalizadas</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cor Principal
                </label>
                <div className="flex gap-3">
                  <input
                    type="color"
                    name="primaryColor"
                    value={form.primaryColor}
                    onChange={handleChange}
                    className="w-14 h-14 rounded-xl cursor-pointer border-2 border-gray-200"
                  />
                  <input
                    type="text"
                    name="primaryColor"
                    value={form.primaryColor}
                    onChange={handleChange}
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cor Secundária
                </label>
                <div className="flex gap-3">
                  <input
                    type="color"
                    name="secondaryColor"
                    value={form.secondaryColor}
                    onChange={handleChange}
                    className="w-14 h-14 rounded-xl cursor-pointer border-2 border-gray-200"
                  />
                  <input
                    type="text"
                    name="secondaryColor"
                    value={form.secondaryColor}
                    onChange={handleChange}
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cor de Destaque
                </label>
                <div className="flex gap-3">
                  <input
                    type="color"
                    name="accentColor"
                    value={form.accentColor}
                    onChange={handleChange}
                    className="w-14 h-14 rounded-xl cursor-pointer border-2 border-gray-200"
                  />
                  <input
                    type="text"
                    name="accentColor"
                    value={form.accentColor}
                    onChange={handleChange}
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent uppercase"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="pt-6 border-t">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Preview</h3>
            <div className="p-6 bg-gray-50 rounded-xl space-y-4">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="px-6 py-2 rounded-full font-medium text-white"
                  style={{ backgroundColor: form.primaryColor }}
                >
                  Botão Primário
                </button>
                <button
                  type="button"
                  className="px-6 py-2 rounded-full font-medium text-white"
                  style={{ backgroundColor: form.secondaryColor }}
                >
                  Botão Secundário
                </button>
                <button
                  type="button"
                  className="px-6 py-2 rounded-full font-medium text-white"
                  style={{ backgroundColor: form.accentColor }}
                >
                  Botão Destaque
                </button>
              </div>

              <div className="flex gap-2">
                {[form.primaryColor, form.secondaryColor, form.accentColor].map((color, i) => (
                  <div key={i} className="flex-1">
                    <div
                      className="h-20 rounded-t-lg"
                      style={{ backgroundColor: color }}
                    />
                    <div className="bg-white p-3 rounded-b-lg shadow-sm">
                      <p className="text-sm font-medium" style={{ color }}>
                        Texto colorido
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{color}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="pt-6 border-t flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={resetTheme}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 font-medium"
              >
                <RotateCcw size={18} />
                Restaurar Padrão
              </button>
              <p className={`text-sm ${saved ? 'text-green-600' : 'text-transparent'}`}>
                Alterações salvas com sucesso!
              </p>
            </div>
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
