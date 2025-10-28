const StorageUtil = {
  initializeData() {
    if (!localStorage.getItem('services')) {
      const defaultServices = [
        { id: 1, name: 'Manicure Clássica', description: 'Tratamento completo das unhas das mãos', price: '25€' },
        { id: 2, name: 'Pedicure Spa', description: 'Tratamento relaxante para os pés', price: '35€' },
        { id: 3, name: 'Unhas de Gel', description: 'Aplicação de gel com design personalizado', price: '45€' }
      ];
      localStorage.setItem('services', JSON.stringify(defaultServices));
    }

    if (!localStorage.getItem('gallery')) {
      const defaultGallery = [
        { id: 1, url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400' },
        { id: 2, url: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400' },
        { id: 3, url: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400' }
      ];
      localStorage.setItem('gallery', JSON.stringify(defaultGallery));
    }

    if (!localStorage.getItem('appointments')) {
      localStorage.setItem('appointments', JSON.stringify([]));
    }

    if (!localStorage.getItem('reviews')) {
      const defaultReviews = [
        { id: 1, name: 'Maria Silva', rating: 5, comment: 'Serviço excelente! Adorei o resultado.', approved: true, createdAt: new Date().toISOString() },
        { id: 2, name: 'Ana Costa', rating: 5, comment: 'Profissionalismo impecável. Recomendo!', approved: true, createdAt: new Date().toISOString() }
      ];
      localStorage.setItem('reviews', JSON.stringify(defaultReviews));
    }
  },

  getServices() {
    return JSON.parse(localStorage.getItem('services') || '[]');
  },

  saveServices(services) {
    localStorage.setItem('services', JSON.stringify(services));
  },

  getGallery() {
    return JSON.parse(localStorage.getItem('gallery') || '[]');
  },

  saveGallery(gallery) {
    localStorage.setItem('gallery', JSON.stringify(gallery));
  },

  getAppointments() {
    return JSON.parse(localStorage.getItem('appointments') || '[]');
  },

  saveAppointment(appointment) {
    const appointments = this.getAppointments();
    const newAppointment = { 
      ...appointment, 
      id: Date.now(), 
      createdAt: new Date().toISOString(),
      status: 'pending',
      approved: false,
      isNew: true
    };
    appointments.push(newAppointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    const notifCount = parseInt(localStorage.getItem('notificationCount') || '0');
    localStorage.setItem('notificationCount', (notifCount + 1).toString());
  },

  deleteAppointment(id) {
    const appointments = this.getAppointments().filter(a => a.id !== id);
    localStorage.setItem('appointments', JSON.stringify(appointments));
  },

  getReviews() {
    return JSON.parse(localStorage.getItem('reviews') || '[]');
  },

  saveReviews(reviews) {
    localStorage.setItem('reviews', JSON.stringify(reviews));
  },

  getNotificationCount() {
    return parseInt(localStorage.getItem('notificationCount') || '0');
  },

  clearNotifications() {
    localStorage.setItem('notificationCount', '0');
    const appointments = this.getAppointments();
    const updated = appointments.map(apt => ({ ...apt, isNew: false }));
    localStorage.setItem('appointments', JSON.stringify(updated));
  },

  updateAppointmentStatus(id, status) {
    const appointments = this.getAppointments();
    const updated = appointments.map(apt => 
      apt.id === id ? { ...apt, status, isNew: false } : apt
    );
    localStorage.setItem('appointments', JSON.stringify(updated));
  }
};

StorageUtil.initializeData();