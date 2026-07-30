export default function InitialLoader({ error } = {}) {
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Échec du chargement</h1>
          <p>Veuillez vérifier votre connexion et réessayer.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-xl text-gray-500 dark:text-gray-400">Préparation de l'application...</p>
      </div>
    </div>
  );
}