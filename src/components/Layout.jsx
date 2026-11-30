import Header from "./Header";
import Footer from "./Footer";

import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="app">
      <Header />
      <main className="main-layout">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
