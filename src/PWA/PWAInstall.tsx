import { useState } from 'react';
import { Download, Smartphone } from 'lucide-react';

import usePWAInstall from '../hooks/usePWAInstall';
import Modal from '../components/Modal/Modal';

// Adjust the Button.scss path to match your folders

const PWAInstall = () => {
  const { isInstalled, isIOS, canInstall, installApp } = usePWAInstall();
 const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (!canInstall && !isIOS) {
    return null;
  }

  return (
    <div className="pwa-install">
      {canInstall && (
        <button
          type="button"
          className="ey-button ey-button--primary "
          onClick={installApp}
        >
          <Download size={18} aria-hidden="true" />
          Install App
        </button>
      )}

      {isIOS && (
        <>
          <button
            type="button"
            className="ey-button ey-button--primary "
            onClick={() => setShowIOSGuide(true)}
          >
            <Smartphone size={18} aria-hidden="true" />
            Install App
          </button>

          <Modal
            isOpen={showIOSGuide}
            title="Install Application"
            onClose={() => setShowIOSGuide(false)}
          >
            <p>Follow these steps to install the application on your iPhone or iPad.</p>

            <ol>
              <li>Open this application in Safari.</li>
              <li>Tap the Share button.</li>
              <li>Select Add to Home Screen.</li>
              <li>Tap Add to complete installation.</li>
            </ol>
          </Modal>
        </>
      )}
    </div>
  );
};

export default PWAInstall;