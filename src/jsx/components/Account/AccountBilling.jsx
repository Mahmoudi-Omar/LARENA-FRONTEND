import { Fragment } from "react";
import PageTitle from "../../layouts/PageTitle";
import AccountDefaultCard from "./Account/AccountDefaultCard";
import { IMAGES, SVGICON } from "../../constant/theme";
import { Link } from "react-router-dom";
import { Nav, Tab } from "react-bootstrap";

const paymentBlog = [
    { image: IMAGES.CardOne, title:'Marcus Morris', cardname:'Card expires at 09/28', cardnumber:'Visa **** 1679', expire:'',},
    { image: IMAGES.CardOne, title:'Marcus Morris', cardname:'Card expires at 09/27', cardnumber:'Visa **** 1679', expire:'',},
    { image: IMAGES.CardTwo, title:'Jason Davis', cardname:'Card expires at 02/26', cardnumber:'Mastercard **** 2704', expire:'',},
    { image: IMAGES.CardTwo, title:'Jason Davis', cardname:'Card expires at 02/26', cardnumber:'Mastercard **** 2704', expire:'',},
];

const addressBlog = [
    {id: 1111, name:'Address 2',},
    {id: 1112, name:'Address 3',},
    {id: 1113, name:'Address 4',},
];
function AccountBilling(){
    return(
        <Fragment>
            <PageTitle activeMenu={'Billing'} motherMenu={'Account'} />
            <div className="container-fluid">
                <div className="card">
                    <AccountDefaultCard activePage={'billing'} />
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        <div className="col-xl-6">
                            <div className="card">
                                <div className="card-body">
                                    <div className="alert alert-warning border-warning outline-dashed py-3 px-3 mt-1 mb-4 mb-0 text-dark d-flex align-items-center">
                                        <div className="clearfix">                                           
                                            {SVGICON.DeactiveInfoIcon}
                                        </div>
                                        <div className="mx-3">
                                            <h6 className="mb-0 fw-semibold">Your Attention is Required!</h6>
                                            <p className="mb-0">Please add a payment method to use tools.<Link to={"#"} className="text-warning">Add Payment Method</Link></p>
                                        </div>
                                    </div>
                                    <div className="row g-3">
                                        <div className="col-sm-6">
                                            <div className="border rounded p-3 h-100">
                                                <h6 className="mb-1">Remaining Account Credits</h6>
                                                <p className="mb-2">We will send you a notification soon. <Link to={"#"} className="text-primary d-block">Make Action Here</Link></p>
                                                <span className="mb-0 fw-semibold text-secondary">$136.00</span>
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="border rounded p-3 h-100">
                                                <h6 className="mb-1">Estimated Cost for Billing Period</h6>
                                                <p className="mb-2">We will send you a notification upon Subscription expiration</p>
                                                <span className="mb-0 fw-semibold text-secondary">$52.00</span>
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="border rounded p-3 h-100">
                                                <h6 className="mb-1">Current Service Usage</h6>
                                                <div className="progress mt-3 mb-1"  aria-valuemax="100">
                                                    <div className="progress-bar rounded-0" style={{width: "60%"}}></div>
                                                </div>
                                                <div className="d-flex justify-content-between">
                                                    <span>Team Users</span>
                                                    <span className="text-secondary">57 of 100 Used</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="border rounded p-3 h-100">
                                                <h6 className="mb-1">Billing Alerts</h6>
                                                <p className="mb-2">Create alerts to notify you on Billing. <Link to={"#"} className="text-primary">My Alerts Here</Link></p>
                                                <span className="badge badge-sm badge-success light">New Alert</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-footer border-0 pt-0">
                                    <div className="row align-items-center">
                                        <div className="col-lg-6 col-md-7">
                                            <h6 className="mb-1">Bob Marley <span className="text-muted">Is your last bill payer</span></h6>
                                            <p className="mb-0">Extended Pro Package. Up to 100 Agents & 25 Projects. Make your business effective</p>						
                                        </div>
                                        <div className="col-lg-6 col-md-5 text-md-end mt-3 mt-md-0">
                                            <Link to={"#"} className="btn btn-danger my-1 light me-2">Cancel Subcription</Link>
                                            <Link to={"#"} className="btn btn-primary my-1">Upgrade Plan</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="card-title">Payment Methods</h4>
                                </div>
                                <div className="card-body">
                                    <div className="row g-3">
                                        {paymentBlog.map((elem, index)=>(
                                            <div className="col-sm-6" key={index}>
                                                <div className="border rounded p-3 h-100">
                                                    <h6 className="mb-2">{elem.title} <span className="badge badge-sm badge-success light border-0 ms-2">New</span></h6>
                                                    <div className="d-flex align-items-center mb-3">
                                                        <div className="clearfix me-2">
                                                            <img src={elem.image} alt="" />
                                                        </div>
                                                        <div className="clearfix">
                                                            <h6 className="mb-1">{elem.cardnumber}</h6>
                                                            <p className="fs-13 mb-0">{elem.cardname}</p>
                                                        </div>
                                                    </div>
                                                    <Link to={"#"} className="btn btn-sm btn-danger light">Delete</Link>{" "}
                                                    <Link to={"#"} className="btn btn-sm btn-info light">Edit</Link>
                                                </div>
                                            </div>
                                        ))}                                        
                                    </div> 
                                </div>
                                <div className="card-footer border-0 pt-0">
                                    <div className="row align-items-center">
                                        <div className="col-lg-6 col-md-7">
                                            <h6 className="mb-1">You have 2 active cards. <span className="text-muted">Another 3 are inactive</span></h6>
                                            <p className="mb-0">Extended Pro Package. Up to 100 Agents & 25 Projects. Make your business effective</p>						
                                        </div>
                                        <div className="col-lg-6 col-md-5 text-md-end mt-3 mt-md-0">
                                            <Link to={"#"} className="btn btn-light my-1">Action</Link>
                                            <Link to={"#"} className="btn btn-primary my-1 ms-2">Add New Card</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="card-title">Billing Addresses</h4>
                                </div>
                                <div className="card-body">
                                    <div className="row g-3">
                                        <div className="col-sm-6">
                                            <div className="border rounded p-3 h-100">
                                                <h6 className="mb-2">Address 1 <span className="badge badge-sm badge-success light border-0 ms-2">New</span></h6>
                                                <p>Ap #285-7193 Ullamcorper Avenue Amesbury HI 93373 United States</p>
                                                <Link to={"#"} className="btn btn-sm btn-danger light">Delete</Link>{" "}
                                                <Link to={"#"} className="btn btn-sm btn-info light">Edit</Link>
                                            </div>
                                        </div>
                                        {addressBlog.map((item, ind)=>(
                                            <div className="col-sm-6" key={ind}>
                                                <div className="border rounded p-3 h-100" key={ind}>
                                                    <h6 className="mb-2">{item.name}</h6>
                                                    <p>Ap #285-7193 Ullamcorper Avenue Amesbury HI 93373 United States</p>
                                                    <Link to={"#"} className="btn btn-sm btn-danger light">Delete</Link>{" "}
                                                    <Link to={"#"} className="btn btn-sm btn-info light">Edit</Link>
                                                </div>
                                            </div>
                                        ))}
                                        
                                    </div>
                                </div>
                                <div className="card-footer border-0 pt-0">
                                    <div className="row align-items-center">
                                        <div className="col-md-6">
                                            <h6 className="mb-0">Tax Location</h6>
                                            <p className="mb-0">United States - 10% VAT <Link to={"#"} className="text-primary">More Info</Link></p>
                                        </div>
                                        <div className="col-md-6 text-md-end mt-3 mt-md-0">
                                            <Link to={"#"} className="btn btn-primary">Add New Address</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <div className="card overflow-hidden h-auto">
                                <Tab.Container defaultActiveKey={'Week'}>
                                    <div className="card-header border-0 flex-wrap gap-2">
                                        <h4 className="card-title">Billing History</h4>
                                        <Nav as="ul" className="nav nav-pills nav-pills-sm nav-pills-bg gap-2" id="myTabBillingHistory" role="tablist">
                                            <Nav.Item as="li" className="nav-item ms-1">
                                                <Nav.Link as="button"  eventKey={'Week'}>Week</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item as="li" className="nav-item ms-1">
                                                <Nav.Link as="button" eventKey={'Month'}>Month</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item as="li" className="nav-item ms-1">
                                                <Nav.Link as="button" eventKey={'Year'}>Year</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item as="li" className="nav-item ms-1">
                                                <Nav.Link as="button"  eventKey={'All'}>All</Nav.Link>
                                            </Nav.Item>
                                        </Nav>
                                    </div>
                                    <div className="card-body table-card-body p-0">
                                        <Tab.Content>
                                            <Tab.Pane eventKey={'Week'} >
                                                <div className="table-responsive">
                                                    <table className="table table-sm table-sm-responsive text-nowrap table-bottom-borderless mb-0">
                                                        <thead className="table-light">
                                                            <tr>
                                                                <th className="mw-120">Date</th>
                                                                <th className="mw-200">Description</th>
                                                                <th className="mw-120">Amount</th>
                                                                <th className="mw-150 text-end">Invoice</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <tr>
                                                                <td>Nov 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for Ocrober 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn  btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn  btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Oct 08, 2025</td>
                                                                <td><span className="text-primary">Invoice for September 2025</span></td>
                                                                <td>$98.03</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn  btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn  btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Aug 24, 2025</td>
                                                                <td>Paypal</td>
                                                                <td>$35.07</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn  btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn  btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Aug 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for July 2025</span></td>
                                                                <td>$142.80</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn  btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn  btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Jul 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for June 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn  btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn  btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Jun 17, 2025</td>
                                                                <td>Paypal</td>
                                                                <td>$23.09</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn  btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn  btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Aug 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for July 2025</span></td>
                                                                <td>$142.80</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn  btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn  btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Jul 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for June 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn  btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn  btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </Tab.Pane>
                                            <Tab.Pane eventKey={'Month'}>
                                                <div className="table-responsive">
                                                    <table className="table table-sm table-sm-responsive table-bottom-borderless mb-0">
                                                        <thead className="table-light">
                                                            <tr>
                                                                <th className="mw-120">Date</th>
                                                                <th className="mw-200">Description</th>
                                                                <th className="mw-120">Amount</th>
                                                                <th className="mw-150 text-end">Invoice</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <tr>
                                                                <td>Nov 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for Ocrober 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Aug 24, 2025</td>
                                                                <td>Paypal</td>
                                                                <td>$35.07</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Aug 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for July 2025</span></td>
                                                                <td>$142.80</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Jul 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for June 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Jun 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for May 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </Tab.Pane>
                                            <Tab.Pane eventKey={'Year'}>
                                                <div className="table-responsive">
                                                    <table className="table table-sm table-sm-responsive table-bottom-borderless mb-0">
                                                        <thead className="table-light">
                                                            <tr>
                                                                <th className="mw-120">Date</th>
                                                                <th className="mw-200">Description</th>
                                                                <th className="mw-120">Amount</th>
                                                                <th className="mw-150 text-end">Invoice</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <tr>
                                                                <td>Nov 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for Ocrober 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Aug 24, 2025</td>
                                                                <td>Paypal</td>
                                                                <td>$35.07</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Aug 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for July 2025</span></td>
                                                                <td>$142.80</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Jul 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for June 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Jun 17, 2025</td>
                                                                <td>Paypal</td>
                                                                <td>$23.09</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </Tab.Pane>
                                            <Tab.Pane eventKey={'All'}>
                                                <div className="table-responsive">
                                                    <table className="table table-sm table-sm-responsive table-bottom-borderless mb-0">
                                                        <thead className="table-light">
                                                            <tr>
                                                                <th className="mw-120">Date</th>
                                                                <th className="mw-200">Description</th>
                                                                <th className="mw-120">Amount</th>
                                                                <th className="mw-150 text-end">Invoice</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <tr>
                                                                <td>Nov 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for Ocrober 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Oct 08, 2025</td>
                                                                <td><span className="text-primary">Invoice for September 2025</span></td>
                                                                <td>$98.03</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Aug 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for July 2025</span></td>
                                                                <td>$142.80</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Jul 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for June 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Jun 17, 2025</td>
                                                                <td>Paypal</td>
                                                                <td>$23.09</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td>Jun 01, 2025</td>
                                                                <td><span className="text-primary">Invoice for May 2025</span></td>
                                                                <td>$123.79</td>
                                                                <td className="text-end">
                                                                    <button type="button" className="btn btn-sm btn-light">PDF</button>
                                                                    <button type="button" className="btn btn-sm btn-light ms-2">View</button>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </Tab.Pane>
                                        </Tab.Content>
                                    </div>
                                </Tab.Container>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
export default AccountBilling;