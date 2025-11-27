import { useState } from 'react';
import { Download, Upload, RotateCcw, AlertTriangle, Check } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function SettingsAdmin() {
  const { data, exportData, importData, resetToDefault } = useData();
  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleExport = () => {
    exportData();
  };

  const handleImport = () => {
    if (!importText.trim()) {
      setImportStatus({ type: 'error', message: 'Cole o JSON para importar' });
      return;
    }

    const success = importData(importText);
    if (success) {
      setImportStatus({ type: 'success', message: 'Dados importados com sucesso!' });
      setImportText('');
      setTimeout(() => setImportStatus(null), 3000);
    } else {
      setImportStatus({ type: 'error', message: 'JSON inválido. Verifique o formato.' });
    }
  };

  const handleFileImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImportText(event.target.result);
      };
      reader.readAsText(file);
    }
  };

  const handleReset = () => {
    resetToDefault();
    setShowResetConfirm(false);
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Export */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
            <Download size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Exportar Dados</h3>
            <p className="text-gray-500 text-sm mb-4">
              Faça backup de todos os dados do site em formato JSON. Você poderá restaurar esses dados posteriormente.
            </p>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold
                       hover:bg-blue-700 transition-colors"
            >
              <Download size={18} />
              Exportar JSON
            </button>
          </div>
        </div>
      </div>

      {/* Import */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-green-100 rounded-xl text-green-600">
            <Upload size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Importar Dados</h3>
            <p className="text-gray-500 text-sm mb-4">
              Restaure dados de um backup anterior ou importe configurações de outro site.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Importar arquivo JSON
                </label>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileImport}
                  className="block w-full text-sm text-gray-500
                           file:mr-4 file:py-2 file:px-4
                           file:rounded-lg file:border-0
                           file:text-sm file:font-semibold
                           file:bg-green-50 file:text-green-700
                           hover:file:bg-green-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ou cole o JSON aqui
                </label>
                <textarea
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent font-mono text-sm resize-none"
                  placeholder='{"siteInfo": {...}, "products": [...], ...}'
                />
              </div>

              {importStatus && (
                <div className={`flex items-center gap-2 p-3 rounded-lg ${
                  importStatus.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                  {importStatus.type === 'success' ? <Check size={18} /> : <AlertTriangle size={18} />}
                  {importStatus.message}
                </div>
              )}

              <button
                onClick={handleImport}
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-xl font-semibold
                         hover:bg-green-700 transition-colors"
              >
                <Upload size={18} />
                Importar Dados
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reset */}
      <div className="bg-white rounded-xl shadow-sm p-6 border-2 border-red-100">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-100 rounded-xl text-red-600">
            <RotateCcw size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Restaurar Padrões</h3>
            <p className="text-gray-500 text-sm mb-4">
              Remove todos os dados personalizados e restaura o site para as configurações iniciais.
              <strong className="text-red-600"> Esta ação não pode ser desfeita!</strong>
            </p>

            {!showResetConfirm ? (
              <button
                onClick={() => setShowResetConfirm(true)}
                className="flex items-center gap-2 bg-red-600 text-white px-5 py-2.5 rounded-xl font-semibold
                         hover:bg-red-700 transition-colors"
              >
                <RotateCcw size={18} />
                Restaurar Padrões
              </button>
            ) : (
              <div className="p-4 bg-red-50 rounded-xl">
                <p className="text-red-700 font-medium mb-4">
                  Tem certeza? Todos os dados serão perdidos permanentemente!
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowResetConfirm(false)}
                    className="px-5 py-2.5 border border-gray-200 text-gray-700 rounded-xl font-semibold
                             hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-5 py-2.5 bg-red-600 text-white rounded-xl font-semibold
                             hover:bg-red-700 transition-colors"
                  >
                    Sim, restaurar tudo
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Data Info */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Resumo dos Dados</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-white p-4 rounded-lg">
            <p className="text-2xl font-bold text-primary-600">{data.products.length}</p>
            <p className="text-sm text-gray-500">Produtos</p>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <p className="text-2xl font-bold text-primary-600">{data.testimonials.length}</p>
            <p className="text-sm text-gray-500">Depoimentos</p>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <p className="text-2xl font-bold text-primary-600">{data.categories.length - 1}</p>
            <p className="text-sm text-gray-500">Categorias</p>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <p className="text-2xl font-bold text-primary-600">
              {Math.round(JSON.stringify(data).length / 1024)}KB
            </p>
            <p className="text-sm text-gray-500">Tamanho</p>
          </div>
        </div>
      </div>
    </div>
  );
}
