import { Outlet } from 'react-router-dom';
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./App.css";

const MainLayout = () => {
  return (
    <div className="app-container" style={{ backgroundColor: '#1f1d1d', color: 'white', minHeight: '100vh' }}>
      <Navbar />
      <main>
     
     
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;