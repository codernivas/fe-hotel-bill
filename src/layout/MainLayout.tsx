import { Outlet } from "react-router-dom";

// import Topbar from "../../components/navigation/Topbar/Topbar";
// import PWAInstall from '../../components/common/PWAInstall/PWAInstall';

import PWAInstall from "../PWA/PWAInstall";

const MainLayout = () => {
  return (
    <div className="main-layout">
      {/* <Topbar hotelName={"JN"} /> */}
      <div className="main-layout__wrapper">
        <div className="main-layout__install">
          <PWAInstall />
        </div>

        <main className="main-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
