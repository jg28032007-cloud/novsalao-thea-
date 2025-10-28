function ProfileManager() {
  const [currentPassword, setCurrentPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [toast, setToast] = React.useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    
    const savedPassword = localStorage.getItem('adminPassword') || 'thea123';
    
    if (currentPassword !== savedPassword) {
      showToast('Password atual incorreta', 'error');
      return;
    }

    if (newPassword.length < 6) {
      showToast('A nova password deve ter pelo menos 6 caracteres', 'error');
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast('As passwords não coincidem', 'error');
      return;
    }

    localStorage.setItem('adminPassword', newPassword);
    showToast('Password alterada com sucesso!', 'success');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div data-name="profile-manager" data-file="components/admin/ProfileManager.js">
      <h1 className="text-3xl font-bold mb-8">Perfil do Admin</h1>
      
      <div className="bg-white p-8 rounded-xl shadow-sm max-w-2xl">
        <h2 className="text-xl font-bold mb-6">Alterar Password</h2>
        
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Password Atual</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Nova Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Confirmar Nova Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>
          <button type="submit" className="btn-primary">Alterar Password</button>
        </form>
      </div>

      <Toast 
        message={toast.message} 
        type={toast.type}
        isVisible={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>
  );
}