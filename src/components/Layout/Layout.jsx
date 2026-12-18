import { Outlet } from "react-router-dom";
import MainNavbar from "../MainNavbar/MainNavbar";
import Footer from "../Footer/Footer";

function Layout() {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <MainNavbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
