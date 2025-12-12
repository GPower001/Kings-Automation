import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import Process from "../Pages/CareerLaunchPad";
import Projects from "../Pages/Projects";
import Service from "../Pages/Service";
import MainLayout from "../components/MainLayouts";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main Layout Wrapper */}
        <Route element={<MainLayout />}>

          {/* Pages inside Layout */}
          <Route path="/" element={<Home />} />
          <Route path="/process" element={<Process />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Service />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
