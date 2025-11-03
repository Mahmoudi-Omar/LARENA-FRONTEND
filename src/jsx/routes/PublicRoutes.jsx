import { Navigate, Route, Routes, Outlet } from "react-router-dom";
import Employees from "../components/Dashboard/Employees";
import Projects from "../components/Dashboard/Projects";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import Nav from "../layouts/nav";
import Footer from "../layouts/Footer";

export default function PublicRoutes() {
  function MainLayout() {
    const { menuToggle } = useContext(ThemeContext);
    return (
      <>
        <div
          id="main-wrapper"
          className={`show ${menuToggle ? "menu-toggle" : ""}`}
        >
          <Nav />
          <div
            className="content-body"
            style={{ minHeight: window.screen.height - 45 }}
          >
            <Outlet />
          </div>
          <Footer />
        </div>
      </>
    );
  }
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="employee" element={<Employees />} />
        <Route path="project" element={<Projects />} />
      </Route>
    </Routes>
  );
}
