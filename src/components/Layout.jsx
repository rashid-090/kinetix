import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0c1017] text-white">
      {/* Shared common header */}
      <Header />

      {/* Route Outlet containing different sub-pages */}
      <main className="flex-grow w-full relative">
        <Outlet />
      </main>

      {/* Shared common footer */}
      <Footer />
    </div>
  );
}
