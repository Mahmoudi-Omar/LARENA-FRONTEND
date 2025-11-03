import { Fragment } from "react";
import { IMAGES, SVGICON } from "../../../constant/theme";
import { Link } from "react-router-dom";

function AccountConnected() {
    return (
        <Fragment>            
            <div className="card">
                <div className="card-header">
                    <div className="clearfix">
                        <h4 className="card-title">Connected Accounts</h4>
                    </div>
                </div>
                <div className="card-body">
                    <div className="alert alert-primary outline-dashed border-2 py-3 px-3 mt-1 mb-3 mb-0 text-dark d-flex">
                        <div className="clearfix">
                            {SVGICON.ConnectAccount}
                        </div>
                        <div className="mx-3">
                            Two-factor authentication adds an extra layer of security to your account. To log in, in you'll need to provide a 4 digit amazing code <Link to={"#"} className="text-primary">Learn More</Link>
                        </div>                                
                    </div>
                    <div className="d-flex align-items-center border-bottom py-3">
                        <div className="avatar avatar-sm p-2" >
                            <img src={IMAGES.Google} alt="google" />
                        </div>
                        <div className="clearfix ms-2">
                            <h6 className="mb-0 fw-semibold">Google</h6>
                            <span className="fs-13">Plan properly your workflow</span>
                        </div>
                        <div className="clearfix ms-auto">
                            <div className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchGoogle" defaultChecked />
                            </div>
                        </div>
                    </div>
                    <div className="d-flex align-items-center border-bottom py-3">
                        <div className="avatar avatar-sm p-2">
                            <img src={IMAGES.GitHub} alt="git" />
                        </div>
                        <div className="clearfix ms-2">
                            <h6 className="fs-14 mb-0 fw-semibold">Github</h6>
                            <span className="fs-13">Keep eye on on your Repositories</span>
                        </div>
                        <div className="clearfix ms-auto">
                            <div className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchGithub" defaultChecked />
                            </div>
                        </div>
                    </div>
                    <div className="d-flex align-items-center py-3">
                        <div className="avatar avatar-sm p-2">
                            <img src={IMAGES.Slack} alt="slack" />
                        </div>
                        <div className="clearfix ms-2">
                            <h6 className="fs-14 mb-0 fw-semibold">Slack</h6>
                            <span className="fs-13">Integrate Projects Discussions</span>
                        </div>
                        <div className="clearfix ms-auto">
                            <div className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchSlack" />
                            </div>
                        </div>
                    </div>                            
                </div>
                <div className="card-footer text-end">
                    <Link to={"#"} className="btn btn-light">Discard</Link>
                    <Link to={"#"} className="btn btn-primary ms-2 mb-2">Save Changes</Link>
                </div>                       
            </div>  
        </Fragment >
    )
}
export default AccountConnected;