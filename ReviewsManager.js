function ReviewsManager() {
  const [reviews, setReviews] = React.useState([]);
  const [deleteId, setDeleteId] = React.useState(null);

  React.useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = () => {
    setReviews(StorageUtil.getReviews());
  };

  const toggleApproval = (id) => {
    const updated = reviews.map(r => 
      r.id === id ? { ...r, approved: !r.approved } : r
    );
    StorageUtil.saveReviews(updated);
    loadReviews();
  };

  const confirmDelete = () => {
    const updated = reviews.filter(r => r.id !== deleteId);
    StorageUtil.saveReviews(updated);
    setDeleteId(null);
    loadReviews();
  };

  return (
    <div data-name="reviews-manager" data-file="components/admin/ReviewsManager.js">
      <h1 className="text-3xl font-bold mb-8">Gestão de Avaliações</h1>
      
      <div className="space-y-4">
        {reviews.map(review => (
          <div key={review.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold">{review.name}</h3>
                <div className="flex text-yellow-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <div key={i} className="icon-star text-sm"></div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleApproval(review.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    review.approved 
                      ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {review.approved ? 'Aprovado' : 'Pendente'}
                </button>
                <button
                  onClick={() => setDeleteId(review.id)}
                  className="p-2 hover:bg-red-50 rounded transition"
                >
                  <div className="icon-trash-2 text-red-600"></div>
                </button>
              </div>
            </div>
            <p className="text-gray-600">{review.comment}</p>
          </div>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteId !== null}
        title="Remover Avaliação"
        message="Tem certeza que deseja remover esta avaliação?"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}