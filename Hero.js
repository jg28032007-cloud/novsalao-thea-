function Hero() {
  try {
    return (
      <section id="home" className="section-padding bg-gradient-to-br from-pink-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300" data-name="hero" data-file="components/Hero.js">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-5xl font-bold mb-6 dark:text-white">
                Beleza e Elegância <br/>
                <span className="text-[var(--primary-color)] dark:text-pink-400">ao seu Alcance</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Tratamentos profissionais de manicure e pedicure com produtos de qualidade premium.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('openReviewPage'))}
                  className="btn-primary"
                >
                  Avaliar Agora
                </button>
                <button 
                  onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 py-3 border-2 border-[var(--primary-color)] text-[var(--primary-color)] rounded-lg font-semibold hover:bg-[var(--secondary-color)] transition"
                >
                  Ver Serviços
                </button>
              </div>
            </div>
            <div className="relative animate-slide-in">
              <img 
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600" 
                alt="Salão de beleza"
                className="rounded-2xl shadow-2xl transition-transform hover:scale-105 duration-300"
              />
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}