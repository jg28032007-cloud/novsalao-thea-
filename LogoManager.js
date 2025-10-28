function LogoManager() {
  const [logo, setLogo] = React.useState('');
  const [newLogoUrl, setNewLogoUrl] = React.useState('');
  const [toast, setToast] = React.useState({ show: false, message: '', type: 'success' });

  React.useEffect(() => {
    const savedLogo = localStorage.getItem('salonLogo');
    if (savedLogo) setLogo(savedLogo);
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  const handleSaveLogo = (e) => {
    e.preventDefault();
    if (newLogoUrl) {
      localStorage.setItem('salonLogo', newLogoUrl);
      setLogo(newLogoUrl);
      setNewLogoUrl('');
      showToast('Logotipo atualizado com sucesso!');
      window.dispatchEvent(new Event('storage'));
    }
  };

  const handleRemoveLogo = () => {
    localStorage.removeItem('salonLogo');
    setLogo('');
    showToast('Logotipo removido com sucesso!');
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <div data-name="logo-manager" data-file="components/admin/LogoManager.js">
      <h1 className="text-3xl font-bold mb-8">Gestão de Logotipo</h1>
      
      <div className="bg-white p-8 rounded-xl shadow-sm max-w-2xl">
        <h2 className="text-xl font-bold mb-6">Logotipo Atual</h2>
        
        {logo ? (
          <div className="mb-6">
            <div className="border-2 border-gray-200 rounded-lg p-8 flex items-center justify-center bg-gray-50 mb-4">
              <img src={logo} alt="Logo" style={{ maxHeight: '120px', width: 'auto' }} />
            </div>
            <button
              onClick={handleRemoveLogo}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Remover Logotipo
            </button>
          </div>
        ) : (
          <p className="text-gray-500 mb-6">Nenhum logotipo carregado</p>
        )}

        <h2 className="text-xl font-bold mb-4">Carregar Novo Logotipo</h2>
        <form onSubmit={handleSaveLogo} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">URL do Logotipo</label>
            <input
              type="url"
              value={newLogoUrl}
              onChange={(e) => setNewLogoUrl(e.target.value)}
              placeholder="https://exemplo.com/logo.png"
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Insira o link da imagem do logotipo (formatos: PNG, JPG, SVG)
            </p>
          </div>
          <button type="submit" className="btn-primary">
            Guardar Logotipo
          </button>
        </form>
      </div>

      <Toast 
        message={toast.message} 
        type={toast.type}
        isVisible={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>
  );
}