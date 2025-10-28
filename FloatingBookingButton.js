function FloatingBookingButton() {
  try {
    return (
      <button
        onClick={() => window.dispatchEvent(new CustomEvent('openBookingPage'))}
        className="fixed bottom-8 right-8 bg-[var(--primary-color)] text-white px-6 py-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-40 flex items-center gap-3"
        title="Agendar agora"
      >
        <div className="icon-calendar text-2xl"></div>
        <span className="hidden md:inline font-semibold text-lg">Agendar Agora</span>
      </button>
    );
  } catch (error) {
    console.error('FloatingBookingButton component error:', error);
    return null;
  }
}