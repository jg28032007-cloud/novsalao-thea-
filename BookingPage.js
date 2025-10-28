function BookingPage({ onClose }) {
  const [formData, setFormData] = React.useState({ 
    name: '', phone: '', service: '', date: '', time: '', email: '' 
  });
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [dateError, setDateError] = React.useState('');

  const validateDateTime = (dateString, timeString) => {
    const selectedDateTime = new Date(`${dateString}T${timeString}`);
    const now = new Date();
    return selectedDateTime >= now;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDateError('');

    if (!validateDateTime(formData.date, formData.time)) {
      setDateError('A data e hora já passaram. Escolha uma válida.');
      return;
    }

    StorageUtil.saveAppointment(formData);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({ name: '', phone: '', service: '', date: '', time: '', email: '' });
      onClose();
    }, 2500);
  };

  try {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white dark:from-gray-900 dark:to-gray-800 animate-fade-in">
        <div className="container-custom py-8">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-[var(--primary-color)] transition mb-8"
          >
            <div className="icon-arrow-left text-xl"></div>
            <span className="font-medium">Voltar</span>
          </button>

          <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[var(--primary-color)] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="icon-calendar text-3xl text-[var(--primary-color)]"></div>
              </div>
              <h1 className="text-3xl font-bold dark:text-white mb-2">Agendar Horário</h1>
              <p className="text-gray-600 dark:text-gray-300">Preencha os dados e entraremos em contacto</p>
            </div>

            {showSuccess ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="icon-check-circle text-4xl text-green-600 dark:text-green-400"></div>
                </div>
                <h2 className="text-2xl font-bold mb-2 dark:text-white">✅ Enviado com Sucesso!</h2>
                <p className="text-gray-600 dark:text-gray-300">Entraremos em contacto em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Nome Completo</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-pink-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Telemóvel</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+351 XXX XXX XXX"
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-pink-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Serviço</label>
                  <input
                    type="text"
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    placeholder="Manicure, Pedicure..."
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-pink-500 outline-none"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 dark:text-gray-300">Data</label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => { setFormData({...formData, date: e.target.value}); setDateError(''); }}
                      className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-pink-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 dark:text-gray-300">Hora</label>
                    <input
                      type="time"
                      required
                      value={formData.time}
                      onChange={(e) => { setFormData({...formData, time: e.target.value}); setDateError(''); }}
                      className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-pink-500 outline-none"
                    />
                  </div>
                </div>
                {dateError && <p className="text-sm text-red-600 dark:text-red-400">{dateError}</p>}
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Email (opcional)</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg shadow-sm focus:ring-2 focus:ring-pink-500 outline-none"
                  />
                </div>
                <button type="submit" className="w-full btn-primary py-3 text-lg">
                  Confirmar Agendamento
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('BookingPage component error:', error);
    return null;
  }
}