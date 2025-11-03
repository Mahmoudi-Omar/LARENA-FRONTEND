import { Link, useNavigate } from "react-router-dom";
// image
import login from "../../assets/images/login.png";
import { SVGICON } from "../constant/theme";


const LockScreen = () => {
    const nav = useNavigate();
    const submitHandler = (e) => {
        e.preventDefault();
        nav("/dashboard");
    };      
  return (
    <div className="auth-wrapper">
        <div className="row">
            <div className="col-xl-6 col-lg-6 order-lg-1">
                <div className="auth-info text-center">
                    <div className="mb-5 mx-auto col-xxl-6">
                        <div className="brand-logo mb-3">                            
                            {SVGICON.logoFavIcon2}
                            {" "}
                            {SVGICON.LogoTextIcon2}
                        </div>
                        <p className="info-text">The Multipurpose dashboard visualizes customer-related metrics and trends over time, providing valuable insights for better decision-making.</p>
                    </div>
                    <div className="auth-media">
                        <img className="w-100 img-fluid" src={login} alt="login" />
                    </div>
                </div>
            </div>
            <div className="col-xl-6 col-lg-6 mx-auto align-self-center">
                <div className="auth-form">
                    <div className="text-center mb-4">
                        <h3 className="mb-0">Account Locked</h3>
                        <p className="mb-0">Your session is secured. Unlock to continue!</p>
                    </div>
                    <form onSubmit={submitHandler}>
                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <div className="position-relative">
                                <input type="password" autocomplete="current-password" className="form-control form-control-lg ic-password" placeholder="Enter your password" />
                                <span className="show-pass position-absolute top-50 end-0 me-2 translate-middle">
                                    <span className="show"><i className="fa fa-eye-slash"></i></span>
                                    <span className="hide"><i className="fa fa-eye"></i></span>
                                </span>
                            </div>
                        </div>
                        <div className="d-flex gap-2 flex-wrap justify-content-between mb-4 mb-lg-5">
                            <div className="form-check custom-checkbox mb-0">
                                <input type="checkbox" className="form-check-input" id="customCheckBox1" required="" />
                                <label className="form-check-label" htmlFor="customCheckBox1">Remember me</label>
                            </div>
                            <Link to="/page-forgot-password" className="btn-link text-primary">Forgot Password?</Link>
                        </div>
                        <div className="text-center mb-4">
                            <button type="submit" className="btn btn-primary btn-lg w-100 mb-3">Unlock</button>
                        </div>
                        <div className="text-center border-bottom border-grey position-relative my-3">
                            <span className="small bg-body-secondary position-absolute top-50 start-50 translate-middle px-2 ">Or continue with</span>
                        </div>
                        <div className="d-flex align-self-center justify-content-center gap-2 py-3">
                            <Link target="_blank" to="https://www.facebook.com/" className="btn btn-sm btn-facebook btn-square rounded-circle"><i className="fab fa-facebook-f"></i></Link>
                            <Link target="_blank" to="https://www.google.com/" className="btn btn-sm btn-google btn-square rounded-circle"><i className="fab fa-google"></i></Link>	
                            <Link target="_blank" to="https://twitter.com/" className="btn btn-sm btn-twitter btn-square rounded-circle"><i className="fab fa-x-twitter"></i></Link>
                            <Link target="_blank" to="https://www.linkedin.com/" className="btn btn-sm btn-linkedin btn-square rounded-circle"><i className="fab fa-linkedin-in"></i></Link>
                        </div>
                        <p className="text-center">Not registered?  
                            <Link to="/page-register" className="btn-link text-primary ms-1">Register</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    </div>    
  );
};

export default LockScreen;
