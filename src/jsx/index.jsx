import { useContext } from "react";

/// React router dom
import { Routes, Route, Outlet, Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { isAuthenticated } from "../store/selectors/AuthSelectors";
import "./i18n";
/// Css
import "./index.css";
import "./chart.css";
import "./step.css";

/// Layout
import Nav from "./layouts/nav";
import Footer from "./layouts/Footer";
import ScrollToTop from "./layouts/ScrollToTop";

/// Dashboard
import Home from "./components/Dashboard/Home";
import DashboardDark from "./components/Dashboard/DashboardDark";
import Performance from "./components/Dashboard/Performance";
import Projects from "./components/Dashboard/Projects";
import TaskSummary from "./components/Dashboard/TaskSummary";
import HomeBlog from "./components/Dashboard/Blog";
import ManageClient from "./components/Dashboard/ManageClient";
import Report from "./components/Dashboard/Report";
import Expenses from "./components/Dashboard/Expenses";
import Task from "./components/Dashboard/Task";
import CoreHr from "./components/Dashboard/CoreHr";

//Apps
import Contacts from "./components/AppsMenu/Contacts";
import Chat from "./components/AppsMenu/Chat";
import User from "./components/AppsMenu/AppProfile/User";
import UserRoles from "./components/AppsMenu/AppProfile/UserRoles";
import AddRole from "./components/AppsMenu/AppProfile/AddRole";
import AppProfile from "./components/AppsMenu/AppProfile/AppProfile";
import AppProfile2 from "./components/AppsMenu/AppProfile/AppProfile2";
import EditProfile from "./components/AppsMenu/AppProfile/EditProfile";
import PostDetails from "./components/AppsMenu/AppProfile/PostDetails";
import CustomerProfile from "./components/AppsMenu/AppProfile/CustomerProfile";
import AppCustomer from "./components/AppsMenu/AppProfile/AppCustomer";
import Compose from "./components/AppsMenu/Email/Compose/Compose";
import Inbox from "./components/AppsMenu/Email/Inbox/Inbox";
import Read from "./components/AppsMenu/Email/Read/Read";
import Calendar from "./components/AppsMenu/Calendar/Calendar";

//Profile
import Overview from "./components/Profile/Overview";
import ProjectsDetails from "./components/Profile/ProjectsDetails";
import Campaigns from "./components/Profile/Campaigns";
import Documents from "./components/Profile/Documents";
import Followers from "./components/Profile/Followers";
import Activity from "./components/Profile/Activity";

//Account
import AccountOverview from "./components/Account/AccountOverview";
import AccountSettings from "./components/Account/AccountSettings";

import AccountActivity from "./components/Account/AccountActivity";
import AccountBilling from "./components/Account/AccountBilling";
import AccountStatements from "./components/Account/AccountStatements";
import AccountReferrals from "./components/Account/AccountReferrals";
import AccountApiKey from "./components/Account/AccountApiKeys";
import AccountLogs from "./components/Account/AccountLogs";
import AccountSecurity from "./components/Account/AccountSecurity";

//CMS
import Content from "./components/Cms/Content";
import Menu from "./components/Cms/Menu";
import EmailTemplate from "./components/Cms/EmailTemplate";
import CmsBlog from "./components/Cms/Blog";
import ContentAdd from "./components/Cms/ContentAdd";
import AddMail from "./components/Cms/AddMail";
import AddBlog from "./components/Cms/AddBlog";
import BlogCategory from "./components/Cms/BlogCategory";

//Aikit pages
import AutoWriter from "./components/Aikit/AutoWriter";
import Scheduler from "./components/Aikit/Scheduler";
import Repurpose from "./components/Aikit/Repurpose";
import RSS from "./components/Aikit/Rss";
import Chatbot from "./components/Aikit/Chatbot";
import FineTuneModels from "./components/Aikit/FineTuneModels";
import AIMenu from "./components/Aikit/AIMenu";
import Settings from "./components/Aikit/Settings";
import ImportExport from "./components/Aikit/ImportExport";

/// Product List
import ProductGrid from "./components/AppsMenu/Shop/ProductGrid/ProductGrid";
import ProductList from "./components/AppsMenu/Shop/ProductList/ProductList";
import ProductDetail from "./components/AppsMenu/Shop/ProductGrid/ProductDetail";
import ProductOrder from "./components/AppsMenu/Shop/ProductOrder";
import Checkout from "./components/AppsMenu/Shop/Checkout/Checkout";
import Invoice from "./components/AppsMenu/Shop/Invoice/Invoice";
import Customers from "./components/AppsMenu/Shop/Customers/Customers";

/// Pages
import LockScreen from "./pages/LockScreen";
import ForgotPassword from "./pages/ForgotPassword";
import Error400 from "./pages/Error400";
import Error403 from "./pages/Error403";
import Error404 from "./pages/Error404";
import Error500 from "./pages/Error500";
import Error503 from "./pages/Error503";

import { ThemeContext } from "../context/ThemeContext";
import Members from "./components/Dashboard/Members";
import Payments from "./components/Profile/Payments";
import AthletePerformance from "./components/Dashboard/AthletePerformance";
import Login from "./pages/Login";
import Registration from "./pages/Registration";


const Markup = () => {
  const allroutes = [
    // Dashboard
    { url: "", component: <Home /> },
    { url: "dashboard", component: <Home /> },
    { url: "dashboard-dark", component: <DashboardDark /> },
    { url: "core-hr", component: <CoreHr /> },
    { url: "performance", component: <Performance /> },
    { url: "project", component: <Projects /> },
    { url: "task-summary", component: <TaskSummary /> },
    { url: "blog-1", component: <HomeBlog /> },
    { url: "manage-client", component: <ManageClient /> },
    { url: "reports", component: <Report /> },
    { url: "expenses", component: <Expenses /> },
    { url: "members", component: <Members /> },
    { url: "athlete-performance", component: <AthletePerformance /> },
    { url: "task", component: <Task /> },


    //Apps
    { url: "contacts", component: <Contacts /> },
    { url: "chat", component: <Chat /> },
    { url: "user", component: <User /> },
    { url: "user-roles", component: <UserRoles /> },
    { url: "add-role", component: <AddRole /> },
    { url: "app-profile", component: <AppProfile /> },
    { url: "app-profile-2", component: <AppProfile2 /> },
    { url: "edit-profile", component: <EditProfile /> },
    { url: "post-details", component: <PostDetails /> },
    { url: "customer", component: <AppCustomer /> },
    { url: "customer-profile", component: <CustomerProfile /> },

    // Apps
    { url: "email-compose", component: <Compose /> },
    { url: "email-inbox", component: <Inbox /> },
    { url: "email-read", component: <Read /> },
    { url: "app-calender", component: <Calendar /> },

    // Shop
    { url: "ecom-product-grid", component: <ProductGrid /> },
    { url: "ecom-product-list", component: <ProductList /> },
    { url: "ecom-product-detail", component: <ProductDetail /> },
    { url: "ecom-product-order", component: <ProductOrder /> },
    { url: "ecom-checkout", component: <Checkout /> },
    { url: "ecom-invoice", component: <Invoice /> },
    { url: "ecom-customers", component: <Customers /> },

    //Profile
    // { url: "profile/overview", component: <Overview /> },
    // { url: "profile/projects", component: <ProfileProjects /> },
    // { url: "profile/projects-details", component: <ProjectsDetails /> },
    // { url: "profile/campaigns", component: <Campaigns /> },
    // { url: "profile/documents", component: <Documents /> },
    // { url: "profile/followers", component: <Followers /> },
    { url: "profile/payments", component: <Payments /> },
    { url: "profile/:fullName", component: <Overview /> },

    //Account
    { url: "account/overview", component: <AccountOverview /> },
    { url: "account/settings", component: <AccountSettings /> },

    { url: "account/activity", component: <AccountActivity /> },
    { url: "account/billing", component: <AccountBilling /> },
    { url: "account/statements", component: <AccountStatements /> },
    { url: "account/referrals", component: <AccountReferrals /> },
    { url: "account/api-keys", component: <AccountApiKey /> },
    { url: "account/logs", component: <AccountLogs /> },
    { url: "account/security", component: <AccountSecurity /> },

    ///Cms
    { url: "content", component: <Content /> },
    { url: "menu", component: <Menu /> },
    { url: "email-template", component: <EmailTemplate /> },
    { url: "blog", component: <CmsBlog /> },
    { url: "add-content", component: <ContentAdd /> },
    { url: "add-email", component: <AddMail /> },
    { url: "add-blog", component: <AddBlog /> },
    { url: "blog-category", component: <BlogCategory /> },

    ///AiKit
    { url: "aikit/prompt", component: <AIMenu /> },
    { url: "aikit/auto-write", component: <AutoWriter /> },
    { url: "aikit/chatbot", component: <Chatbot /> },
    { url: "aikit/fine-tune-models", component: <FineTuneModels /> },
    { url: "aikit/import", component: <ImportExport /> },
    { url: "aikit/repurpose", component: <Repurpose /> },
    { url: "aikit/rss", component: <RSS /> },
    { url: "aikit/setting", component: <Settings /> },
    { url: "aikit/scheduled", component: <Scheduler /> },
  ];

  function NotFound() {
    const url = allroutes.map((route) => route.url);
    let path = window.location.pathname;
    path = path.split("/");
    path = path[path.length - 1];

    if (url.indexOf(path) <= 0) {
      return <Error404 />;
    }
  }

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/page-register" element={<Registration />} />
        <Route path="/page-lock-screen" element={<LockScreen />} />
        <Route path="/page-forgot-password" element={<ForgotPassword />} />
        <Route path="/page-error-400" element={<Error400 />} />
        <Route path="/page-error-403" element={<Error403 />} />
        <Route path="/page-error-404" element={<Error404 />} />
        <Route path="/page-error-500" element={<Error500 />} />
        <Route path="/page-error-503" element={<Error503 />} />
        <Route element={<RequireAuth><MainLayout /></RequireAuth>}>
          {allroutes.map((data, i) => (
            <Route
              key={i}
              exact
              path={`${data.url}`}
              element={data.component}
            />
          ))}
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ScrollToTop />
    </>
  );
};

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

function RequireAuth({ children }) {
  const authenticated = useSelector(isAuthenticated);
  const location = useLocation();
  return authenticated ? children : <Navigate to="/login" state={{ from: location }} replace />;
}

export default Markup;
