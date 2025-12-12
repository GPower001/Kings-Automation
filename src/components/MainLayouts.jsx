import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Navigation */}
      <Header />

      {/* Page Content */}
      <main className="flex-1 p-0">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
   </div>
   );
}