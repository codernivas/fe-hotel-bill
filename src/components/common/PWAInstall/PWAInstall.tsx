import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';

import usePWAInstall from '../../../hooks/usePWAInstall';

import './PWAInstall.scss';

const PWAInstall = () => {
  const {
    isInstalled,
    isIOS,
    canInstall,
    installApp
  } = usePWAInstall();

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
          className="pwa-install__button"
          onClick={installApp}
          type="button"
        >
          <Download size={18} />
          Install App
        </button>
      )}

      {isIOS && (
        <>
          <button
            className="pwa-install__button"
            onClick={() => setShowIOSGuide(true)}
            type="button"
          >
            <Smartphone size={18} />
            Install App
          </button>

          {showIOSGuide && (
            <div className="pwa-install__overlay">
              <div className="pwa-install__modal">

                <button
                  className="pwa-install__close"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close installation guide"
                  type="button"
                >
                  <X size={20} />
                </button>

                <h2>Install Application</h2>

                <p>
                  Follow these steps to install the application
                  on your iPhone or iPad.
                </p>

                <ol>
                  <li>
                    Open this application in Safari.
                  </li>

                  <li>
                    Tap the Share button.
                  </li>

                  <li>
                    Select Add to Home Screen.
                  </li>

                  <li>
                    Tap Add to complete installation.
                  </li>
                </ol>

                <button
                  onClick={() => setShowIOSGuide(false)}
                  type="button"
                >
                  Got it
                </button>

              </div>
            </div>
          )}
        </>
      )}

    </div>
  );
};

export default PWAInstall;