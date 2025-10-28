function Header() {
  const [logo, setLogo] = React.useState('');

  React.useEffect(() => {
    const savedLogo = localStorage.getItem('salonLogo');
    if (savedLogo) setLogo(savedLogo);
  }, []);

  try {
    return (
      <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-50 transition-colors duration-300" data-name="header" data-file="components/Header.js">
        <div className="container-custom">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-3">
              {logo ? (
                <div className="logo-container">
                  <img src={logo} alt="Salão Thea" />
                </div>
              ) : (
                <div className="w-10 h-10 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
                  <div className="icon-sparkles text-xl text-white"></div>
                </div>
              )}
              <h1 className="text-2xl font-bold text-[var(--primary-color)] dark:text-pink-400">Salão Thea</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 dark:text-gray-300 hover:text-[var(--primary-color)] transition">Início</a>
              <a href="#services" className="text-gray-700 dark:text-gray-300 hover:text-[var(--primary-color)] transition">Serviços</a>
              <a href="#gallery" className="text-gray-700 dark:text-gray-300 hover:text-[var(--primary-color)] transition">Galeria</a>
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('openBookingPage'))}
                className="text-gray-700 dark:text-gray-300 hover:text-[var(--primary-color)] transition"
              >
                Agendar
              </button>
            </nav>
            <div className="flex items-center gap-4">
              <DarkModeToggle />
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('openContactModal'))}
                className="btn-primary"
              >
                Contactar
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}