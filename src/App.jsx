import { lazy, Suspense, useEffect } from "react";

/// Components
import Index from "./jsx";
import { connect, useDispatch } from "react-redux";
import {
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { checkAutoLogin } from "./services/AuthService";
import { isAuthenticated } from "./store/selectors/AuthSelectors";
import "./assets/vendor/@flaticon/flaticon-uicons/css/all/all.css";
// import 'swiper/css';
import "./assets/vendor/swiper/swiper-bundle.min.css";
import "./assets/vendor/metismenu/css/metisMenu.min.css";
import "./assets/vendor/datatable/dataTables.min.css";
import "./assets/vendor/datatable/plugins.css";
import "react-nestable/dist/styles/index.css";

import "./assets/css/plugins.css";
import "./assets/css/style.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ForgotPassword = lazy(() => import("./jsx/pages/ForgotPassword"));
const SignUp = lazy(() => import("./jsx/pages/Registration"));
const Login = lazy(() => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(import("./jsx/pages/Login")), 500);
  });
});

function withRouter(Component) {
  function ComponentWithRouterProp(props) {
    let location = useLocation();
    let navigate = useNavigate();
    let params = useParams();

    return <Component {...props} router={{ location, navigate, params }} />;
  }

  return ComponentWithRouterProp;
}

function App(props) {
  return (
    <>
      <Suspense
        fallback={
          <div id="preloader">
            <div className="sk-three-bounce">
              <div className="sk-child sk-bounce1"></div>
              <div className="sk-child sk-bounce2"></div>
              <div className="sk-child sk-bounce3"></div>
            </div>
          </div>
        }
      >
        <Index />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar
          theme="dark"
        />
      </Suspense>
    </>
  );
}

const mapStateToProps = (state) => {
  return {
    isAuthenticated: isAuthenticated(state),
  };
};
export default withRouter(connect(mapStateToProps)(App));
