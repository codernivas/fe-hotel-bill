import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from 'react';

import { registerSW } from 'virtual:pwa-register';

interface PWAContextType {
  needRefresh: boolean;
  offlineReady: boolean;
  updateApplication: () => Promise<void>;
  dismissUpdate: () => void;
  dismissOfflineReady: () => void;
}

const PWAContext = createContext<PWAContextType | undefined>(
  undefined
);

interface PWAProviderProps {
  children: ReactNode;
}

export const PWAProvider = ({ children }: PWAProviderProps) => {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);

  const [updateSW, setUpdateSW] = useState<
    ((reloadPage?: boolean) => Promise<void>) | null
  >(null);

  useEffect(() => {
    let intervalId: number | undefined;

    const update = registerSW({
      immediate: true,

      onNeedRefresh() {
        setNeedRefresh(true);
      },

      onOfflineReady() {
        setOfflineReady(true);
      },

      onRegisteredSW(_swUrl, registration) {
        if (!registration) return;

        intervalId = window.setInterval(() => {
          if (navigator.onLine) {
            registration.update().catch(console.error);
          }
        }, 60 * 60 * 1000);
      }
    });

    setUpdateSW(() => update);

    return () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, []);

  const updateApplication = useCallback(async () => {
    if (!updateSW) return;

    await updateSW(true);
  }, [updateSW]);

  const dismissUpdate = useCallback(() => {
    setNeedRefresh(false);
  }, []);

  const dismissOfflineReady = useCallback(() => {
    setOfflineReady(false);
  }, []);

  return (
    <PWAContext.Provider
      value={{
        needRefresh,
        offlineReady,
        updateApplication,
        dismissUpdate,
        dismissOfflineReady
      }}
    >
      {children}
    </PWAContext.Provider>
  );
};

export const usePWA = () => {
  const context = useContext(PWAContext);

  if (!context) {
    throw new Error('usePWA must be used inside PWAProvider');
  }

  return context;
};