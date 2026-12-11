import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import "./App.css";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import LandingPage from "./pages/LandingPage";
import LaunchEvent from "./pages/LaunchEvent";

function ScrollRestoration() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Restore saved scroll position
    const savedPosition = sessionStorage.getItem(pathname);

    if (savedPosition) {
      window.scrollTo(0, parseInt(savedPosition, 10));
    } else {
      window.scrollTo(0, 0);
    }

    // Save scroll position before leaving the page
    return () => {
      sessionStorage.setItem(pathname, window.scrollY);
    };
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollRestoration />

      <div className="w-full">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<LandingPage />} />
            <Route path="/scholarship" element={<LandingPage />} />
            <Route path="/launch-event" element={<LaunchEvent />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;