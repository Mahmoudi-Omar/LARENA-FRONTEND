import { Fragment, useContext } from "react";
import PageTitle from "../../layouts/PageTitle";
import AccountDefaultCard from "./Account/AccountDefaultCard";
import SliderBlog from "./Account/SliderBlog";
import SliderBlog2 from "./Account/SliderBlog2";
import { IMAGES } from "../../constant/theme";
import { Link } from "react-router-dom";
import LicenseTable from "./Account/LicenseTable";
import AccountActivityChart from "./Account/AccountActivityChart";
import { ThemeContext } from "../../../context/ThemeContext";


function AccountSecurity(){
    const {background} = useContext(ThemeContext);
    console.log(background.value, "value");
        
    return(
        <Fragment>
            <PageTitle activeMenu={'Security'} motherMenu={'Dashboard'} />
             <div className="container-fluid">
                <div className="card">
                    <AccountDefaultCard activePage={'security'} />
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        <div className="col-xxl-5 col-xl-8">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="heading mb-0">Security Summary</h4>
                                </div>                               
                                <AccountActivityChart />
                            </div>
                        </div>
                        <div className="col-xxl-3 col-xl-4 col-lg-6">
                            <div className="row">
                                <div className="col-12">
                                    <div className="card">
                                        <div className="card-body p-sm-4 p-3">
                                            <SliderBlog />                                        
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="card">
                                        <div className="card-body">
                                            <SliderBlog2 />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6">
                            <div className="card">
                                <div className="card-body text-center p-3 pb-0">
                                    <div className="clearfix">
                                        <h4>Upgrade to Pro <br/> Create Limitless Deals</h4>
                                        <p>Craft a headline that is both informative and will capture creating an outline, and checking facts</p>
                                        <Link to={"#"} className="btn btn-primary">Upgrade Now</Link>
                                    </div>
                                </div>                                
                                <div className="px-2 pt-3">
                                    
                                    {
                                        background.value === "dark" ?
                                        <img className="view-dark img-fluid" src={IMAGES.UpgradeDark} alt="dark" />
                                        :
                                        <img className="view-light img-fluid" src={IMAGES.UpgradeLight} alt="light" />
                                    }
                                </div>
                                
                            </div>
                        </div>
                        <div className="col-xxl-12 col-xl-8">
                            <LicenseTable />
                        </div>
                    </div>
                </div>
             </div>
        </Fragment>
    )
}
export default AccountSecurity;