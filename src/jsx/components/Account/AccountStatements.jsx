import { Fragment } from "react";
import AccountDefaultCard from "./Account/AccountDefaultCard";
import PageTitle from "../../layouts/PageTitle";
import StatementTable from "./Account/StatementTable";
import { Link } from "react-router-dom";

function AccountStatements(){
    return(
        <Fragment>
            <PageTitle activeMenu={'Statements'} motherMenu={'Dashboard'} />
            <div className="container-fluid">
                <div className="card">
                    <AccountDefaultCard activePage={'statements'} />
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        <div className="col-xl-4">
                            <div className="row">
                                <div className="col-12">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4 className="card-title">Earnings</h4>
                                        </div>
                                        <div className="card-body">
                                            <p>Last 30 day earnings calculated. Apart from arranging the order of topics.</p>
                                            <div className="row g-2 mb-3">
                                                <div className="col-sm-4 col-6 col-xl-6 col-xxl-4">
                                                    <div className="bg-light rounded p-3">
                                                        <h6 className="mb-0">$6,840</h6>
                                                        <span className="small">Net Earnings</span>
                                                    </div>
                                                </div>
                                                <div className="col-sm-4 col-6 col-xl-6 col-xxl-4">
                                                    <div className="bg-light rounded p-3">
                                                        <h6 className="mb-0">+17,8%</h6>
                                                        <span className="small">Change</span>
                                                    </div>
                                                </div>
                                                <div className="col-sm-4 col-12 col-xl-12 col-xxl-4">
                                                    <div className="bg-light rounded p-3">
                                                        <h6 className="mb-0">$1,240</h6>
                                                        <span className="small">Fees</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Link to={"#"} className="btn btn-primary">Withdraw Earnings</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4 className="card-title">Invoices</h4>
                                        </div>
                                        <div className="card-body">
                                            <p className="mb-2">Download apart from order of the good awesome invoice topics.</p>
                                            <form action="#">
                                                <div className="d-flex">
                                                    <div className="clearfix flex-grow-1">
                                                        <select className="default-select form-control">
                                                            <option>Seller Annual Fee</option>
                                                            <option>Seller Monthly Fee</option>
                                                        </select>
                                                    </div>
                                                    <div className="clearfix ms-3">
                                                        <button type="button" className="btn btn-square btn-primary"><i className="fa fa-arrow-down"></i></button>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-8">
                            <StatementTable />
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
export default AccountStatements;