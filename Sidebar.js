function Sidebar({ currentView, setCurrentView, onLogout }) {
  const [notifCount, setNotifCount] = React.useState(0);

  React.useEffect(() => {
    const updateNotifications = () => {
      setNotifCount(StorageUtil.getNotificationCount());
    };
    updateNotifications();
    const interval = setInterval(updateNotifications, 2000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { id: 'stats', label: 'Dashboard', icon: 'chart-bar' },
    { id: 'logo', label: 'Logotipo', icon: 'image' },
    { id: 'gallery', label: 'Galeria', icon: 'images' },
    { id: 'services', label: 'Serviços', icon: 'sparkles' },
    { id: 'appointments', label: 'Agendamentos', icon: 'calendar', badge: notifCount },
    { id: 'reviews', label: 'Avaliações', icon: 'star' },
    { id: 'profile', label: 'Perfil', icon: 'user' }
  ];

  const handleViewChange = (id) => {
    setCurrentView(id);
    if (id === 'appointments' && notifCount > 0) {
      StorageUtil.clearNotifications();
      setNotifCount(0);
    }
  };

  return (
    <div className="w-64 bg-white shadow-lg h-full" data-name="sidebar" data-file="components/admin/Sidebar.js">
      <div className="p-6 border-b">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
            <div className="icon-sparkles text-xl text-white"></div>
          </div>
          <div>
            <h2 className="font-bold text-lg">Salão Thea</h2>
            <p className="text-sm text-gray-500">Admin</p>
          </div>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => handleViewChange(item.id)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition ${
              currentView === item.id 
                ? 'bg-[var(--primary-color)] text-white' 
                : 'hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`icon-${item.icon} text-xl`}></div>
              <span className="font-medium">{item.label}</span>
            </div>
            {item.badge > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full min-w-[20px] text-center">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="absolute bottom-0 w-64 p-4 border-t">
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-red-50 text-red-600 transition"
        >
          <div className="icon-log-out text-xl"></div>
          <span className="font-medium">Sair</span>
        </button>
      </div>
    </div>
  );
}