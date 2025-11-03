import { Fragment } from "react";
import PageTitle from "../../layouts/PageTitle";
import AccountDefaultCard from "./Account/AccountDefaultCard";
import BasicForm from "./Account/BasicForm";
import { Link } from "react-router-dom";
import AccountConnected from "./Account/AcccountConnected";
import { SVGICON } from "../../constant/theme";

const notificationBlog = [
    {id:'1', inputid:111, title:'Notifications'},
    {id:'2', inputid:112, title:'Billing Updates'},
    {id:'3', inputid:113 , title:'New Team Members'},
    {id:'4', inputid:114, title:'Completed Projects'},
    {id:'5', inputid:115, title:'Newsletters'},
];

function AccountSettings() {
    return (
        <Fragment>
            <PageTitle activeMenu={'Setting'} motherMenu={'Dashboard'} />
            <div className="container-fluid">
                <div className="card">
                    <AccountDefaultCard activePage={'settings'} />
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        <div className="col-xl-8">
                            <div className="row">
								<div className="col-12 col-xxl-12">
                                    <div className="card">
                                        <div className="card-header">
                                            <h6 className="card-title">Basic Info</h6>
                                        </div>
                                        <div className="card-body">
                                            <BasicForm />
                                        </div>
                                        <div className="card-footer text-end">
                                            <Link to={"#"} className="btn btn-light">Discard</Link>
                                            <Link to={"#"} className="btn btn-primary ms-2">Save Changes</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-12">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4 className="card-title">Deactivate Account</h4>
                                        </div>
                                        <div className="card-body">
                                            <div className="alert alert-warning outline-dashed border-2 py-3 px-3 mt-1 mb-4 mb-0 text-dark d-flex align-items-center">
												<div className="clearfix">
													{SVGICON.DeactiveInfoIcon}
												</div>
												<div className="mx-3">
													<h6 className="mb-0 fw-semibold">You are about to deactivate your account.</h6>
													<p className="mb-0">To enhance security, please confirm your email or phone number when resetting your password. 
                                                        <Link to={"#"} className="text-warning"> Find Out More.</Link>
                                                    </p>
												</div>
											</div>
											<div className="form-check custom-checkbox me-4 my-1 d-inline-block">
												<input type="checkbox" className="form-check-input mb-0" id="checkboxDeactivation" required="" />
												<label className="form-check-label mb-0 text-secondary" htmlFor="checkboxDeactivation">Confirm Account Deactivation</label>
											</div>
                                        </div>
                                        <div className="card-footer text-end">
                                            <Link to={"#"} className="btn btn-danger ms-2">Deactivate Account</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-4">
                            <div className="row">
                                <div className="col-12 col-xl-6 col-xxl-12">
                                    <AccountConnected />  
                                </div>
                                <div className="col-12 col-xl-6 col-xxl-12">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4 className="heading mb-0">Notifications</h4>
                                        </div>
                                        <div className="card-body py-3">
                                            <form className="mt-2">
                                                {notificationBlog.map((ele, ind)=>(
                                                    <div className="clearfix border-bottom py-3" key={ind}>
                                                        <div className="row align-items-center">
                                                            <div className="col-sm-6">
                                                                <label className="form-label mb-md-0">{ele.title}</label>
                                                            </div>
                                                            <div className="col-sm-3 col-6">
                                                                <div className="form-check custom-checkbox me-4 mb-0 d-inline-block">
                                                                    <input type="checkbox" className="form-check-input mb-0" id={`checkboxinp${ele.inputid}`} required=""/>
                                                                    <label className="form-check-label mb-0" htmlFor={`checkboxinp${ele.inputid}`}>Email</label>
                                                                </div>
                                                            </div>
                                                            <div className="col-sm-3 col-6">
                                                                <div className="form-check custom-checkbox me-4 mb-0 d-inline-block">
                                                                    <input type="checkbox" className="form-check-input mb-0" id={`checkboxsecond${ele.inputid}`} required=""/>
                                                                    <label className="form-check-label mb-0" htmlFor={`checkboxinp${ele.inputid}`}>Phone</label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}                                            
                                            </form>
                                        </div>
                                        <div className="card-footer text-end">
                                            <Link to={"#"} className="btn btn-light">Discard</Link>
                                            <Link to={"#"} className="btn btn-primary ms-2">Save Changes</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
export default AccountSettings;