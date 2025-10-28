function Services() {
  const [services, setServices] = React.useState([]);

  React.useEffect(() => {
    setServices(StorageUtil.getServices());
  }, []);

  try {
    return (
      <section id="services" className="section-padding bg-white dark:bg-gray-800 transition-colors duration-300" data-name="services" data-file="components/Services.js">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Nossos Serviços</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">Tratamentos profissionais para cuidar de você</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-[var(--secondary-color)] dark:bg-gray-700 p-6 rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-white dark:bg-gray-600 rounded-lg flex items-center justify-center mb-4">
                  <div className="icon-star text-xl text-[var(--primary-color)] dark:text-pink-400"></div>
                </div>
                <h3 className="text-xl font-bold mb-2 dark:text-white">{service.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{service.description}</p>
                <p className="text-2xl font-bold text-[var(--primary-color)] dark:text-pink-400">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Services component error:', error);
    return null;
  }
}