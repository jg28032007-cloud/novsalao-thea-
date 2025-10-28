function ServicesManager() {
  const [services, setServices] = React.useState([]);
  const [editing, setEditing] = React.useState(null);
  const [form, setForm] = React.useState({ name: '', description: '', price: '' });
  const [deleteId, setDeleteId] = React.useState(null);

  React.useEffect(() => {
    loadServices();
  }, []);

  const loadServices = () => {
    setServices(StorageUtil.getServices());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let updated;
    if (editing) {
      updated = services.map(s => s.id === editing ? { ...s, ...form } : s);
      setEditing(null);
    } else {
      updated = [...services, { id: Date.now(), ...form }];
    }
    StorageUtil.saveServices(updated);
    setForm({ name: '', description: '', price: '' });
    loadServices();
  };

  const handleEdit = (service) => {
    setEditing(service.id);
    setForm({ name: service.name, description: service.description, price: service.price });
  };

  const confirmDelete = () => {
    const updated = services.filter(s => s.id !== deleteId);
    StorageUtil.saveServices(updated);
    setDeleteId(null);
    loadServices();
  };

  return (
    <div data-name="services-manager" data-file="components/admin/ServicesManager.js">
      <h1 className="text-3xl font-bold mb-8">Gestão de Serviços</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm mb-6 space-y-4">
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({...form, name: e.target.value})}
          placeholder="Nome do serviço"
          className="w-full px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="text"
          value={form.description}
          onChange={(e) => setForm({...form, description: e.target.value})}
          placeholder="Descrição"
          className="w-full px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="text"
          value={form.price}
          onChange={(e) => setForm({...form, price: e.target.value})}
          placeholder="Preço (ex: 25€)"
          className="w-full px-4 py-2 border rounded-lg"
          required
        />
        <button type="submit" className="btn-primary">
          {editing ? 'Atualizar' : 'Adicionar'}
        </button>
      </form>

      <div className="space-y-4">
        {services.map(service => (
          <div key={service.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg">{service.name}</h3>
              <p className="text-gray-600">{service.description}</p>
              <p className="text-[var(--primary-color)] font-bold mt-2">{service.price}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(service)} className="p-2 hover:bg-blue-50 rounded transition">
                <div className="icon-edit text-blue-600"></div>
              </button>
              <button onClick={() => setDeleteId(service.id)} className="p-2 hover:bg-red-50 rounded transition">
                <div className="icon-trash-2 text-red-600"></div>
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteId !== null}
        title="Remover Serviço"
        message="Tem certeza que deseja remover este serviço?"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}