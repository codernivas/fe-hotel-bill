import { useEffect, useRef, useState } from 'react';
import { usePWA } from '../../../context/PWAContext';
import useOnlineStatus from '../../../hooks/useOnlineStatus';

import './PWANotification.scss';

const PWANotification = () => {
  const isOnline = useOnlineStatus();

  const {
    needRefresh,
    offlineReady,
    updateApplication,
    dismissUpdate,
    dismissOfflineReady
  } = usePWA();

  const [showRestored, setShowRestored] = useState(false);
  const [updating, setUpdating] = useState(false);

  const previousOnline = useRef(isOnline);

useEffect(() => {
  if (!previousOnline.current && isOnline) {
    setShowRestored(true);

    const timer = window.setTimeout(() => {
      setShowRestored(false);
    }, 3000);

    previousOnline.current = isOnline;

    return () => window.clearTimeout(timer);
  }

  previousOnline.current = isOnline;
}, [isOnline]);

  useEffect(() => {
    if (isOnline) {
      setShowRestored(true);

      const timer = window.setTimeout(() => {
        setShowRestored(false);
      }, 3000);

      return () => window.clearTimeout(timer);
    }

    setShowRestored(false);
  }, [isOnline]);

  const handleUpdate = async () => {
    try {
      setUpdating(true);
      await updateApplication();
    } catch (error) {
      console.error('Application update failed:', error);
      setUpdating(false);
    }
  };

  return (
    <div className="pwa-notification" aria-live="polite">
      
      {!isOnline && (
        <div className="pwa-notification__offline">
          <strong>You're offline</strong>
          <span>
            Some features may be unavailable.
          </span>
        </div>
      )}

      {isOnline && showRestored && (
        <div className="pwa-notification__online">
          <strong>You're back online!</strong>
          <span>Internet connection restored.</span>
        </div>
      )}

      {offlineReady && (
        <div className="pwa-notification__ready">
          <span>Application is ready to work offline.</span>

          <button
            onClick={dismissOfflineReady}
            type="button"
            aria-label="Dismiss offline notification"
          >
            ×
          </button>
        </div>
      )}

      {needRefresh && (
        <div className="pwa-notification__update">
          <div>
            <strong>New version available!</strong>
            <span>
              Update the application to get the latest features.
            </span>
          </div>

          <div className="pwa-notification__actions">
            <button
              onClick={handleUpdate}
              disabled={updating}
              type="button"
            >
              {updating ? 'Updating...' : 'Update Now'}
            </button>

            <button
              onClick={dismissUpdate}
              disabled={updating}
              type="button"
            >
              Later
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default PWANotification;