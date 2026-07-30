import { createContext, useContext, useEffect, useState } from 'react';

const OnlineStatusContext = createContext(true);

export function OnlineStatusProvider({ children }) {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <OnlineStatusContext.Provider value={online}>
      {children}
      {!online && (
        <div className="fixed bottom-0 left-0 right-0 bg-yellow-500 text-black text-center py-2 z-50">
          Vous êtes hors ligne. Certaines fonctionnalités peuvent être limitées.
        </div>
      )}
    </OnlineStatusContext.Provider>
  );
}

export const useOnlineStatus = () => useContext(OnlineStatusContext);