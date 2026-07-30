import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-200">
      <Header />
      <main className="flex-grow px-1 sm:px-1 lg:px-1 py-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;