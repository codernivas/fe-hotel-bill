import AppRoutes from './routes/AppRoutes';
import PWANotification from './components/common/PWANotification/PWANotification';

function App() {
  return (
    <>
      <PWANotification />
      <AppRoutes />
    </>
  );
}

export default App;