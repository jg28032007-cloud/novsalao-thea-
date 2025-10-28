function AppointmentsManager() {
  const [appointments, setAppointments] = React.useState([]);
  const [deleteId, setDeleteId] = React.useState(null);
  const [filter, setFilter] = React.useState('all');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [dateFilter, setDateFilter] = React.useState('');
  const [toast, setToast] = React.useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  React.useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    setAppointments(StorageUtil.getAppointments());
  };

  const confirmDelete = () => {
    StorageUtil.deleteAppointment(deleteId);
    setDeleteId(null);
    loadAppointments();
    showToast('Agendamento eliminado com sucesso');
  };

  const handleStatusChange = (id, status) => {
    StorageUtil.updateAppointmentStatus(id, status);
    loadAppointments();
    showToast('Estado atualizado com sucesso');
  };

  const toggleApproval = (id) => {
    const appointments = StorageUtil.getAppointments();
    const updated = appointments.map(apt => 
      apt.id === id ? { ...apt, approved: !apt.approved, isNew: false } : apt
    );
    localStorage.setItem('appointments', JSON.stringify(updated));
    loadAppointments();
    showToast('Estado de aprovação atualizado');
  };

  const openWhatsApp = (phone, appointment) => {
    const cleanPhone = phone.replace(/\D/g, '');
    const message = encodeURIComponent(
      `Olá ${appointment.name}, aqui é do Salão Thea. Estamos a confirmar o seu agendamento para o dia ${appointment.date} às ${appointment.time}. Até breve!`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
  };

  const openEmail = (email) => {
    window.location.href = `mailto:${email}`;
  };

  const exportToPDF = () => {
    const data = appointments.map(apt => 
      `${apt.name} | ${apt.service} | ${apt.date} ${apt.time} | ${apt.status} | ${apt.phone}${apt.email ? ' | ' + apt.email : ''}`
    ).join('\n');
    
    const blob = new Blob([`LISTA DE AGENDAMENTOS\n\n${data}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `agendamentos-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredAppointments = appointments.filter(apt => {
    const matchesStatus = filter === 'all' || apt.status === filter;
    const matchesSearch = !searchTerm || 
      apt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.service.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = !dateFilter || apt.date === dateFilter;
    
    return matchesStatus && matchesSearch && matchesDate;
  });

  return (
    <div data-name="appointments-manager" data-file="components/admin/AppointmentsManager.js">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Gestão de Agendamentos</h1>
        <button
          onClick={exportToPDF}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <div className="icon-download text-lg"></div>
          Exportar Dados
        </button>
      </div>

      <div className="mb-6 space-y-4">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Pesquisar por nome ou serviço..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500"
          />
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-lg transition ${filter === 'all' ? 'bg-pink-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}>
            Todos ({appointments.length})
          </button>
          <button onClick={() => setFilter('pending')} className={`px-4 py-2 rounded-lg transition ${filter === 'pending' ? 'bg-pink-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}>
            Pendentes ({appointments.filter(a => a.status === 'pending').length})
          </button>
          <button onClick={() => setFilter('completed')} className={`px-4 py-2 rounded-lg transition ${filter === 'completed' ? 'bg-pink-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}>
            Concluídos ({appointments.filter(a => a.status === 'completed').length})
          </button>
        </div>
      </div>
      
      {filteredAppointments.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow-sm text-center text-gray-500">
          Nenhum agendamento encontrado
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Nome</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Serviço</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Data</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Hora</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Contacto</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Aprovação</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Estado</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredAppointments.map(apt => (
                <tr key={apt.id} className={`hover:bg-gray-50 transition ${apt.isNew ? 'bg-blue-50' : ''}`}>
                  <td className="px-4 py-4">
                    {apt.name}
                    {apt.isNew && <span className="ml-2 text-xs bg-red-500 text-white px-2 py-1 rounded">Novo</span>}
                  </td>
                  <td className="px-4 py-4">{apt.service}</td>
                  <td className="px-4 py-4">{apt.date}</td>
                  <td className="px-4 py-4">{apt.time}</td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2 items-center">
                      <button onClick={() => openWhatsApp(apt.phone, apt)} className="text-green-600 hover:text-green-800" title={`WhatsApp: ${apt.phone}`}>
                        <div className="icon-message-circle text-lg"></div>
                      </button>
                      {apt.email && (
                        <button onClick={() => openEmail(apt.email)} className="text-blue-600 hover:text-blue-800" title={apt.email}>
                          <div className="icon-mail text-lg"></div>
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      onClick={() => toggleApproval(apt.id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                        apt.approved 
                          ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {apt.approved ? 'Aprovado' : 'Pendente'}
                    </button>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      apt.status === 'completed' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {apt.status === 'completed' ? 'Concluído' : 'Em Progresso'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      {apt.status !== 'completed' && (
                        <button
                          onClick={() => handleStatusChange(apt.id, 'completed')}
                          className="text-green-600 hover:text-green-800 transition"
                          title="Marcar como concluído"
                        >
                          <div className="icon-check-circle text-lg"></div>
                        </button>
                      )}
                      <button
                        onClick={() => setDeleteId(apt.id)}
                        className="text-red-600 hover:text-red-800 transition"
                        title="Eliminar"
                      >
                        <div className="icon-trash-2 text-lg"></div>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteId !== null}
        title="Remover Agendamento"
        message="Tem certeza que deseja remover este agendamento?"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />

      <Toast 
        message={toast.message} 
        type={toast.type}
        isVisible={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>
  );
}