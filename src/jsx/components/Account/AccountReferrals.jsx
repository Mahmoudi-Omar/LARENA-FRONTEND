import { Fragment } from "react";
import PageTitle from "../../layouts/PageTitle";
import AccountDefaultCard from "./Account/AccountDefaultCard";
import ReferralsTable from "./Account/ReferralsTable";
import { Link } from "react-router-dom";

const balanceSheet = [
    {
        amount: "$62,250.0",
        label: "Net Earnings",
        bgColor: "bg-warning-subtle",
        textColor: "text-warning"
    },
    {
        amount: "$7,325.00",
        label: "Balance",
        bgColor: "bg-success-subtle",
        textColor: "text-success"
    },
    {
        amount: "$5,500",
        label: "Avg Deal Size",
        bgColor: "bg-danger-subtle",
        textColor: "text-danger"
    },
    {
        amount: "780",
        label: "Referral Signups",
        bgColor: "bg-primary-subtle",
        textColor: "text-primary"
    }
];

function AccountReferrals(){
    return(
        <Fragment>
            <PageTitle activeMenu={'Billing'} motherMenu={'Dashboard'} />
            <div className="container-fluid">
                <div className="card">
                    <AccountDefaultCard activePage={'referrals'} />
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        <div className="col-xxl-12">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="heading mb-0">Referral Program</h4>
                                </div>
                                <div className="card-body">
                                    <div className="row mb-3">
                                        <div className="col-lg-6 mb-3">
                                            <h6 className="mb-1">How to use Referral Program</h6>
                                            <p>Elevate your post: Integrate images for impact, smooth flow, humor, and clarity on complex subjects</p>
                                            <Link to={"#"} className="btn btn-light">Get Started</Link>
                                        </div>
                                        <div className="col-lg-6 mb-3">
                                            <h6 className="mb-1">Your Referral Link</h6>
                                            <p>Craft your blog post: Choose a topic, outline, research, and fact-check diligently</p>
                                            <div className="select-text-wrap">
                                                <div className="text-select-copy border px-3 py-2 rounded mb-3 text-primary">https://dexginlab.com/reffer/</div>
                                                <button type="button" className="btn btn-light btn-select-text">Copy Link</button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row mb-3 g-2">
                                        {balanceSheet.map((ele, ind)=>(
                                            <div className="col-lg-3 col-sm-6" key={ind}>
                                                <div className={`rounded p-3 text-center ${ele.bgColor}`}>
                                                    <h3 className="mb-0 fw-semibold">{ele.amount}</h3>
                                                    <span className={`${ele.textColor}`}>{ele.label}</span>
                                                </div>
                                            </div>
                                        ))}                                    
                                    </div>
                                    <div className="clearfix">
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
                                    </div>                                    
                                </div>
                                <div className="card-footer border-0 pt-0">
                                    <div className="alert alert-primary outline-dashed border-2 d-sm-flex align-items-center px-4 py-3 mb-0">
                                        <i className="fa-solid fa-building-columns text-primary fs-24 align-self-start"></i>
                                        <div className="mx-sm-3 my-3 my-sm-0">
                                            <h6 className="mb-0 fw-semibold">Withdraw Your Funds to Bank</h6>
                                            <p className="mb-0">Securely withdraw money to your bank account, with a $25 fee.</p>
                                        </div>
                                        <div className="clearfix flex-shrink-0 ms-sm-auto">
                                            <Link to={"#"} className="btn btn-primary">Withdraw Money</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-12">
                            <ReferralsTable />
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
export default AccountReferrals;