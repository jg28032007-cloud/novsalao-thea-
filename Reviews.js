function Reviews() {
  const [reviews, setReviews] = React.useState([]);

  React.useEffect(() => {
    const allReviews = StorageUtil.getReviews();
    setReviews(allReviews.filter(r => r.approved));
  }, []);

  try {
    return (
      <section className="section-padding bg-[var(--secondary-color)] dark:bg-gray-900 transition-colors duration-300" data-name="reviews" data-file="components/Reviews.js">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">O Que Dizem as Clientes</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">Avaliações reais de quem confia em nós</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[var(--primary-color)] dark:bg-pink-600 rounded-full flex items-center justify-center mr-4">
                    <div className="icon-user text-xl text-white"></div>
                  </div>
                  <div>
                    <h4 className="font-bold dark:text-white">{review.name}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <div key={i} className="icon-star text-sm"></div>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Reviews component error:', error);
    return null;
  }
}