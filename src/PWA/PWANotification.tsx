import { useEffect, useRef, useState } from 'react';
import ToastMessage, { ToastContainer } from '../components/ToastMessage/ToastMessage';
import { usePWA } from '../context/PWAContext';
import useOnlineStatus from '../hooks/useOnlineStatus';
// Adjust this path to where you put the toast component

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

  // Show "back online" only after a real offline -> online change
  useEffect(() => {
    const wasOffline = !previousOnline.current;
    previousOnline.current = isOnline;

    if (!wasOffline || !isOnline) return;

    setShowRestored(true);
    const timer = window.setTimeout(() => setShowRestored(false), 3000);

    return () => window.clearTimeout(timer);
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
    <ToastContainer>
      {!isOnline && (
        <ToastMessage
          variant="offline"
          title="You're offline"
          message="Some features may be unavailable."
        />
      )}

      {isOnline && showRestored && (
        <ToastMessage
          variant="online"
          title="You're back online!"
          message="Internet connection restored."
        />
      )}

      {offlineReady && (
        <ToastMessage
          message="Application is ready to work offline."
          onClose={dismissOfflineReady}
        />
      )}

      {needRefresh && (
        <ToastMessage
          title="New version available!"
          message="Update the application to get the latest features."
          actions={[
            {
              label: updating ? 'Updating...' : 'Update Now',
              onClick: handleUpdate,
              disabled: updating
            },
            { label: 'Later', onClick: dismissUpdate, disabled: updating }
          ]}
        />
      )}
    </ToastContainer>
  );
};

export default PWANotification;