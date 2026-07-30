import ErrorBoundary from './ErrorBoundary';

const RouteErrorFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white p-8">
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-2">Page indisponible</h2>
      <p className="mb-6">Une erreur est survenue lors du chargement de cette page.</p>
      <a href="/" className="text-blue-600 underline">Retour à l'accueil</a>
    </div>
  </div>
);

export default function RouteErrorBoundary({ children }) {
  return (
    <ErrorBoundary fallback={<RouteErrorFallback />}>
      {children}
    </ErrorBoundary>
  );
}