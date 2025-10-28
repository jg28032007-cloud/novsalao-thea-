function Footer() {
  try {
    return (
      <footer className="bg-gray-900 text-white section-padding" data-name="footer" data-file="components/Footer.js">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Salão Thea</h3>
              <p className="text-gray-400">Beleza e elegância para você</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contacto</h4>
              <div className="space-y-2">
                <a href="mailto:contacto@salaothea.pt" className="block text-gray-400 hover:text-white transition">
                  Email: contacto@salaothea.pt
                </a>
                <a href="tel:+351920646469" className="block text-gray-400 hover:text-white transition">
                  Tel: +351 920 646 469
                </a>
                <a href="https://wa.me/351920646469" target="_blank" className="flex items-center gap-2 text-gray-400 hover:text-white transition">
                  <div className="icon-message-circle text-lg"></div>
                  <span>WhatsApp: +351 920 646 469</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Morada</h4>
              <p className="text-gray-400">
                Rua Engenheiro Guilherme Santos, nº 32<br/>
                Louriçal, Portugal
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Salão Thea. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}
