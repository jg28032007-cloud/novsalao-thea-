function DashboardStats() {
  const [stats, setStats] = React.useState({
    services: 0,
    totalAppointments: 0,
    completedAppointments: 0,
    pendingAppointments: 0,
    reviews: 0,
    avgRating: 0
  });
  const chartRef = React.useRef(null);
  const chartInstance = React.useRef(null);

  React.useEffect(() => {
    const updateStats = () => {
      const services = StorageUtil.getServices();
      const appointments = StorageUtil.getAppointments();
      const reviews = StorageUtil.getReviews().filter(r => r.approved);
      const avgRating = reviews.length > 0 
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        : 0;

      const completed = appointments.filter(a => a.status === 'completed').length;
      const pending = appointments.filter(a => a.status === 'pending').length;

      setStats({
        services: services.length,
        totalAppointments: appointments.length,
        completedAppointments: completed,
        pendingAppointments: pending,
        reviews: reviews.length,
        avgRating
      });
    };

    updateStats();
    const interval = setInterval(updateStats, 3000);
    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d');
      const ChartJS = window.Chart;
      
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      chartInstance.current = new ChartJS(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Concluídos', 'Pendentes'],
          datasets: [{
            data: [stats.completedAppointments, stats.pendingAppointments],
            backgroundColor: ['#10b981', '#f59e0b']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: true, position: 'bottom' }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [stats]);

  const statCards = [
    { label: 'Serviços Ativos', value: stats.services, icon: 'sparkles', color: 'bg-blue-500' },
    { label: 'Total Agendamentos', value: stats.totalAppointments, icon: 'calendar', color: 'bg-green-500' },
    { label: 'Concluídos', value: stats.completedAppointments, icon: 'check-circle', color: 'bg-green-600' },
    { label: 'Avaliação Média', value: stats.avgRating, icon: 'star', color: 'bg-yellow-500' }
  ];

  const exportData = () => {
    const data = {
      services: StorageUtil.getServices(),
      gallery: StorageUtil.getGallery(),
      appointments: StorageUtil.getAppointments(),
      reviews: StorageUtil.getReviews(),
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `salao-thea-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div data-name="dashboard-stats" data-file="components/admin/DashboardStats.js">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={exportData}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <div className="icon-download text-lg"></div>
          Exportar Dados
        </button>
      </div>
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <div className={`icon-${stat.icon} text-xl text-white`}></div>
              </div>
            </div>
            <p className="text-gray-600 text-sm">{stat.label}</p>
            <p className="text-3xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-bold mb-4">Progresso de Agendamentos</h2>
        <div className="h-64">
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    </div>
  );
}