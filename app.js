class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Algo deu errado</h1>
            <p className="text-gray-600 mb-4">Pedimos desculpa, mas algo inesperado aconteceu.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Recarregar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [showBookingPage, setShowBookingPage] = React.useState(false);
  const [showReviewPage, setShowReviewPage] = React.useState(false);

  React.useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
      document.documentElement.classList.add('dark');
    }

    const handleOpenBooking = () => setShowBookingPage(true);
    const handleOpenReview = () => setShowReviewPage(true);
    window.addEventListener('openBookingPage', handleOpenBooking);
    window.addEventListener('openReviewPage', handleOpenReview);
    return () => {
      window.removeEventListener('openBookingPage', handleOpenBooking);
      window.removeEventListener('openReviewPage', handleOpenReview);
    };
  }, []);

  try {
    if (showBookingPage) {
      return <BookingPage onClose={() => setShowBookingPage(false)} />;
    }

    if (showReviewPage) {
      return <ReviewPage onClose={() => setShowReviewPage(false)} />;
    }

    return (
      <div data-name="app" data-file="app.js" className="dark:bg-gray-900 transition-colors duration-300">
        <Header />
        <Hero />
        <Services />
        <Gallery />
        <Reviews />
        <Footer />
        <ContactModal />
        <FloatingBookingButton />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);