import { useContext, useEffect } from "react";

//Import Components
import { ThemeContext } from "../../../context/ThemeContext";
import PageTitle from "../../layouts/PageTitle";
import DashboardContent from "./DashboardContent";

const DashboardDark = () => {
  const { changeBackground } = useContext(ThemeContext);
  useEffect(() => {
    changeBackground({ value: "dark", label: "Dark" });
  }, []);

  return (
    <>
      <PageTitle motherMenu={"Dashboard"} activeMenu={"Home"} />
      <div className="container-fluid">
        <DashboardContent />
      </div>
    </>
  );
};
export default DashboardDark;
