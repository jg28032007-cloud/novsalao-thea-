function Gallery() {
  const [gallery, setGallery] = React.useState([]);

  React.useEffect(() => {
    setGallery(StorageUtil.getGallery());
  }, []);

  try {
    return (
      <section id="gallery" className="section-padding bg-gray-50 dark:bg-gray-900 transition-colors duration-300" data-name="gallery" data-file="components/Gallery.js">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Galeria</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">Confira nossos trabalhos</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((item) => (
              <div key={item.id} className="relative overflow-hidden rounded-lg cursor-pointer">
                <img 
                  src={item.url} 
                  alt="Trabalho"
                  className="w-full h-64 object-cover hover:scale-110 hover:brightness-110 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Gallery component error:', error);
    return null;
  }
}