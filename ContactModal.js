function ContactModal() {
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('openContactModal', handleOpen);
    return () => window.removeEventListener('openContactModal', handleOpen);
  }, []);

  if (!isOpen) return null;

  const openWhatsApp = () => {
    window.open('https://wa.me/351920646469?text=Olá%2C%20gostaria%20de%20mais%20informações', '_blank');
  };

  const openMaps = () => {
    window.open('https://www.google.com/maps/search/?api=1&query=Rua+Engenheiro+Guilherme+Santos+32+Louriçal+Portugal', '_blank');
  };

  try {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4" onClick={() => setIsOpen(false)}>
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl animate-fade-in" onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold dark:text-white">Contacte-nos</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-700 dark:text-gray-400">
              <div className="icon-x text-2xl"></div>
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <div className="icon-phone text-xl text-white"></div>
              </div>
              <div>
                <p className="font-semibold dark:text-white">Telefone</p>
                <a href="tel:+351920646469" className="text-[var(--primary-color)] dark:text-pink-400 hover:underline">
                  +351 920 646 469
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <div className="icon-mail text-xl text-white"></div>
              </div>
              <div>
                <p className="font-semibold dark:text-white">Email</p>
                <a href="mailto:contacto@salaothea.pt" className="text-[var(--primary-color)] dark:text-pink-400 hover:underline break-all">
                  contacto@salaothea.pt
                </a>
              </div>
            </div>

            <div 
              onClick={openMaps}
              className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition"
            >
              <div className="w-10 h-10 bg-[var(--primary-color)] rounded-full flex items-center justify-center flex-shrink-0">
                <div className="icon-map-pin text-xl text-white"></div>
              </div>
              <div>
                <p className="font-semibold dark:text-white">Morada</p>
                <p className="text-[var(--primary-color)] dark:text-pink-400">
                  Rua Engenheiro Guilherme Santos, nº 32<br/>
                  Louriçal, Portugal
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Clique para abrir no Google Maps</p>
              </div>
            </div>

            <button
              onClick={openWhatsApp}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
            >
              <div className="icon-message-circle text-xl"></div>
              Enviar mensagem WhatsApp
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ContactModal component error:', error);
    return null;
  }
}