function GalleryManager() {
  const [gallery, setGallery] = React.useState([]);
  const [newUrl, setNewUrl] = React.useState('');
  const [deleteId, setDeleteId] = React.useState(null);

  React.useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = () => {
    setGallery(StorageUtil.getGallery());
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (newUrl) {
      const updated = [...gallery, { id: Date.now(), url: newUrl }];
      StorageUtil.saveGallery(updated);
      setNewUrl('');
      loadGallery();
    }
  };

  const confirmDelete = () => {
    const updated = gallery.filter(item => item.id !== deleteId);
    StorageUtil.saveGallery(updated);
    setDeleteId(null);
    loadGallery();
  };

  return (
    <div data-name="gallery-manager" data-file="components/admin/GalleryManager.js">
      <h1 className="text-3xl font-bold mb-8">Gestão de Galeria</h1>
      
      <form onSubmit={handleAdd} className="bg-white p-6 rounded-xl shadow-sm mb-6">
        <div className="flex gap-4">
          <input
            type="url"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="URL da imagem"
            className="flex-1 px-4 py-2 border rounded-lg"
            required
          />
          <button type="submit" className="btn-primary">Adicionar</button>
        </div>
      </form>

      <div className="grid md:grid-cols-3 gap-4">
        {gallery.map(item => (
          <div key={item.id} className="relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
            <img src={item.url} alt="Gallery" className="w-full h-48 object-cover" />
            <button
              onClick={() => setDeleteId(item.id)}
              className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition"
            >
              <div className="icon-trash-2 text-sm"></div>
            </button>
          </div>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteId !== null}
        title="Remover Imagem"
        message="Tem certeza que deseja remover esta imagem da galeria?"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}