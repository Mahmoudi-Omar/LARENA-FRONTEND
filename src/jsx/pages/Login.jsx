import { useState} from 'react'
import { connect, useDispatch } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { loadingToggleAction,loginAction,
} from '../../store/actions/AuthActions';


import logo from '../../assets/images/login.png';
import { SVGICON } from '../constant/theme';

function Login (props) {
	const [showIcon, setShowIcon] = useState(true);	
	const navigate = useNavigate();
    const [email, setEmail] = useState('demo@example.com');
    let errorsObj = { email: '', password: '' };
    const [errors, setErrors] = useState(errorsObj);
    const [password, setPassword] = useState('123456');
    const dispatch = useDispatch();

    function onLogin(e) {		
        e.preventDefault();
        let error = false;
        const errorObj = { ...errorsObj };
        if (email === '') {
            errorObj.email = 'Email is Required';
            error = true;
        }
        if (password === '') {
            errorObj.password = 'Password is Required';
            error = true;
        }
        setErrors(errorObj);
        if (error) {
			return ;
		}		
		dispatch(loadingToggleAction(true));
		dispatch(loginAction(email, password, navigate));
    }
  	return (        
		<div>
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
								<p className="info-text">The CRM dashboard visualizes customer-related metrics and trends over time, providing valuable insights for better decision-making.</p>
							</div>
							<div className="auth-media">
								<img className="w-100 img-fluid" src={logo} alt="login" />
							</div>
						</div>
					</div>
					<div className="col-xl-6 col-lg-6 mx-auto align-self-center">
						<div className="auth-form">
							<div className="text-center mb-4">
								<h3 className="mb-0">Sign In</h3>
								<p className="mb-0">Log in to continue your journey!</p>
							</div>

							
							<form onSubmit={onLogin}>
								{props.errorMessage && (
									<div className='text-danger border p-1 my-2'>
										{props.errorMessage}
									</div>
								)}
								{props.successMessage && (
									<div className='text-success p-1 my-2'>
										{props.successMessage}
									</div>
								)}
								<div className="mb-3">
									<label className="form-label">Email</label><span className='text-danger'>*</span>
									<input type="email" className="form-control form-control-lg" placeholder="hello@example.com" value={email} onChange={(e) => setEmail(e.target.value)}/>
									{errors.email && <div className="text-danger fs-12">{errors.email}</div>}
								</div>
								<div className="mb-3">
									<label className="form-label">Password</label><span className='text-danger'>*</span>
									<div className="position-relative">
										<input 
											type={showIcon ? "password" : "text" }
											className="form-control form-control-lg ic-password" 
											placeholder="Enter your password" 
											value={password} onChange={(e) => setPassword(e.target.value)}
										/>										
										<span className={`show-pass position-absolute top-50 end-0 me-2 translate-middle ${showIcon ? "" : "active"}`}
											onClick={()=>setShowIcon(!showIcon)}
										>
											<span className="show"><i className="fa fa-eye-slash"/></span>
											<span className="hide"><i className="fa fa-eye"/></span>
										</span>
									</div>
									{errors.password && <div className="text-danger fs-12">{errors.password}</div>}
								</div>
								<div className="d-flex gap-2 flex-wrap justify-content-between mb-4 mb-lg-5">
									<div className="form-check custom-checkbox mb-0">
										<input type="checkbox" className="form-check-input" id="customCheckBox1" required="" />
										<label className="form-check-label" htmlFor="customCheckBox1">Remember me</label>
									</div>
									<Link to="/page-forgot-password" className="btn-link text-primary">Forgot Password?</Link>
								</div>
								<div className="text-center mb-4">
									<button type="submit" className="btn btn-primary btn-lg w-100 mb-3">Sign In</button>
								</div>
								<div className="text-center border-bottom border-grey position-relative my-3">
									<span className="small bg-body-secondary position-absolute top-50 start-50 translate-middle px-2 ">Or continue with</span>
								</div>
								<div className="d-flex align-self-center justify-content-center gap-2 py-3">
									<Link target="_blank" to="https://www.facebook.com/" className="btn btn-sm btn-facebook btn-square rounded-circle"><i className="fab fa-facebook-f"/></Link>
									<Link target="_blank" to="https://www.google.com/" className="btn btn-sm btn-google btn-square rounded-circle"><i className="fab fa-google"/></Link>
									<Link target="_blank" to="https://twitter.com/" className="btn btn-sm btn-twitter btn-square rounded-circle"><i className="fab fa-x-twitter"/></Link>
									<Link target="_blank" to="https://www.linkedin.com/" className="btn btn-sm btn-linkedin btn-square rounded-circle"><i className="fab fa-linkedin-in"/></Link>
								</div>
								<p className="text-center">Not registered?  
									<Link className="btn-link text-primary ms-1" to="/page-register">Register</Link>
								</p>
							</form>
						</div>
					</div>
				</div>
			</div>			
		</div>            
    )
}

const mapStateToProps = (state) => {
    return {
        errorMessage: state.auth.errorMessage,
        successMessage: state.auth.successMessage,
        showLoading: state.auth.showLoading,
    };
};
export default connect(mapStateToProps)(Login);