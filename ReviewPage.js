function ReviewPage({ onClose }) {
  const [formData, setFormData] = React.useState({ name: '', rating: 5, comment: '' });
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [charCount, setCharCount] = React.useState(0);
  const maxChars = 150;

  const handleCommentChange = (e) => {
    const text = e.target.value;
    if (text.length <= maxChars) {
      setFormData({ ...formData, comment: text });
      setCharCount(text.length);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const reviews = StorageUtil.getReviews();
    const newReview = {
      id: Date.now(),
      name: formData.name || 'Anônimo',
      rating: formData.rating,
      comment: formData.comment,
      approved: false,
      createdAt: new Date().toISOString()
    };
    reviews.push(newReview);
    StorageUtil.saveReviews(reviews);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({ name: '', rating: 5, comment: '' });
      setCharCount(0);
      onClose();
    }, 2500);
  };

  try {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white dark:from-gray-900 dark:to-gray-800 animate-fade-in">
        <div className="container-custom py-8">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-yellow-500 transition mb-8"
          >
            <div className="icon-arrow-left text-xl"></div>
            <span className="font-medium">Voltar</span>
          </button>

          <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="icon-star text-3xl text-yellow-500"></div>
              </div>
              <h1 className="text-3xl font-bold dark:text-white mb-2">Deixe sua Avaliação</h1>
              <p className="text-gray-600 dark:text-gray-300">Sua opinião é muito importante para nós</p>
            </div>

            {showSuccess ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="icon-check-circle text-4xl text-green-600 dark:text-green-400"></div>
                </div>
                <h2 className="text-2xl font-bold mb-2 dark:text-white">✅ Obrigado!</h2>
                <p className="text-gray-600 dark:text-gray-300">Sua avaliação foi enviada com sucesso.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Seu Nome (opcional)</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-3 dark:text-gray-300">Avaliação</label>
                  <div className="flex gap-2 justify-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className="text-4xl transition-transform hover:scale-125"
                      >
                        <div className={`icon-star ${star <= formData.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}></div>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                    Comentário ({charCount}/{maxChars})
                  </label>
                  <textarea
                    required
                    value={formData.comment}
                    onChange={handleCommentChange}
                    rows="4"
                    placeholder="Compartilhe sua experiência..."
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none resize-none"
                  ></textarea>
                </div>
                <button type="submit" className="w-full px-6 py-3 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition text-lg">
                  Enviar Avaliação
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ReviewPage component error:', error);
    return null;
  }
}