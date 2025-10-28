function Dashboard() {
  const [currentView, setCurrentView] = React.useState('stats');

  React.useEffect(() => {
    if (localStorage.getItem('adminAuth') !== 'true') {
      window.location.href = 'admin.html';
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    window.location.href = 'admin.html';
  };

  const renderContent = () => {
    switch(currentView) {
      case 'stats': return <DashboardStats />;
      case 'logo': return <LogoManager />;
      case 'gallery': return <GalleryManager />;
      case 'services': return <ServicesManager />;
      case 'appointments': return <AppointmentsManager />;
      case 'reviews': return <ReviewsManager />;
      case 'profile': return <ProfileManager />;
      default: return <DashboardStats />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} onLogout={handleLogout} />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Dashboard />);