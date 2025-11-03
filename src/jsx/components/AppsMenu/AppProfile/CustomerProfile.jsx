import {useState, useRef, useEffect} from 'react';
import {Link} from 'react-router-dom';
import { IMAGES } from '../../../constant/theme';
import { Modal } from 'react-bootstrap';
import PageTitle from '../../../layouts/PageTitle';

const basicDetails = [
    {name: 'Email', subtitle:'demo123@gmail.com'},
    {name: 'Phone', subtitle:'+91 12345647890'},
    {name: 'Date of birth', subtitle:'13 June 1996'},
    {name: 'Position', subtitle:'Computer Engineer'},
];
const cardData = [
    {title:"Name", subtitle:"Henry Saiplay"},
    {title:"Number", subtitle:"1234 5678 9101 1213"},
    {title:"Expires", subtitle:"11/2023"},
    {title:"Type", subtitle:"Master Card"},
    {title:"Issuer", subtitle:"IDBF"},
    {title:"Id", subtitle:"1-85222gfgvv52"},
];
const cardData2 = [
    {title:'Billing Address', subtitle:'USA'},
    {title:'Phone', subtitle:'+01 123 456 789 0'},
    {title:'Email', subtitle:'demo@gmail.com'},
    {title:'Origin', subtitle:'Uk'},
    {title:'CVC Check', subtitle:'Done'},
];
const account = [
    {title:'Account ID', subtitle:'#5-658A555c'},
    {title:'Billing Email', subtitle:'demo@gmail.com'},
    {title:'Billing Address', subtitle:'Po.123 USA'},
    {title:'Language', subtitle:'English'},
    {title:'Tax ID', subtitle:'W3-52325'},
];

const tableData = [
   {id:"#5521452", Product:"Google Chrome", Status:'Pending', Date:'12 February 2022', Amount:'900'},
   {id:"#5454421", Product:"Salesforce CRM", Status:'Inprogress', Date:'13 March 2023', Amount:'500'},
   {id:"#5454422", Product:"Shopify eCommerce", Status:'Completed', Date:'13 March 2023', Amount:'700'},
   {id:"#5857455", Product:"Slack collaboration platform", Status:'Inprogress', Date:'24 June 2023', Amount:'800'},
   {id:"#5857460", Product:"Slack collaboration platform", Status:'Inprogress', Date:'24 April 2023', Amount:'800'},
   {id:"#5454422", Product:"Shopify eCommerce", Status:'Pending', Date:'13 March 2023', Amount:'700'},
]   

const CustomerProfile = () => {
    const [data, setData] = useState(
        document.querySelectorAll("#customer-tblwrapper tbody tr")
    );
    const sort = 6;
    const activePag = useRef(0);
    const [test, settest] = useState(0);
    const chageData = (frist, sec) => {
        for (var i = 0; i < data.length; ++i) {
            if (i >= frist && i < sec) {
                data[i].classList.remove("d-none");
            } else {
                data[i].classList.add("d-none");
            }
        }
    };
    
    useEffect(() => {
        setData(document.querySelectorAll("#customer-tblwrapper tbody tr"));
    }, [test]);

    activePag.current === 0 && chageData(0, sort);
    let paggination = Array(Math.ceil(data.length / sort))
        .fill()
        .map((_, i) => i + 1);
    const onClick = (i) => {
        activePag.current = i;
        chageData(activePag.current * sort, (activePag.current + 1) * sort);
        settest(i);
    };
    const [editModal, setEditModal] = useState();
    return (
        <>
            <PageTitle activeMenu={'Customer Profile'} motherMenu={'Dashboard'}  /> 
            <div className="container-fluid">
				<div className="row">
					<div className="col-xl-3">
						<div className="card h-auto">
							<div className="card-body">
								<div className="text-center mb-3">
									<img src={IMAGES.User} className="avatar avatar-lg rounded-circle mb-2" alt="" />
									<h4>Thomas Fleming</h4>
								</div>
								
                                <ul className="list-group list-group-flush">
                                    {basicDetails.map((item, index)=>(
                                        <li key={index} className="list-group-item px-0">
                                            <span>{item.name}</span>                                            
                                            <h6 className="m-0">{item.subtitle}</h6>
                                        </li>
                                    ))}		
                                    <li className="list-group-item px-0">
										<span className="d-block mb-1">Social</span>
                                        <ul className="d-flex gap-1">
                                            <li><a href={"https://www.facebook.com/dexignzone"}  rel="noreferrer" target="_blank" className="btn btn-square btn-sm btn-facebook"><i className="fa-brands fa-facebook-f"/></a></li>
                                            <li><a href={"https://www.whatsapp.com/"}  rel="noreferrer" className="btn btn-square btn-sm btn-whatsapp" target="_blank"><i className="fa-brands fa-whatsapp"/></a></li>
                                            <li><a href={"https://www.linkedin.com/in/dexignzone"}  rel="noreferrer" target="_blank" className="btn btn-square btn-sm btn-linkedin"><i className="fa-brands fa-linkedin-in"/></a></li>
                                            <li><a href={"skype:rahulxarma?chat"} className="btn btn-square btn-sm btn-skype"><i className="fa-brands fa-skype"/></a></li>
                                        </ul>
                                    </li>								
                                </ul>								
								
								<div className="d-flex mt-3 justify-content-end">
                                    <Link to={"#"} className="btn btn-sm btn-danger light"><i className="fa-solid fa-trash"/> Delete</Link>
									<button type="button" className="btn btn-sm btn-primary ms-2" onClick={()=>setEditModal(true)}>
										<i className="fa-solid fa-pen-to-square"/> Edit
									</button>									
								</div>
							</div>
						</div>
					</div>
                    <div className='col-xl-9'>
                        <h4 className="mb-2">Membership</h4>
						<div className="card h-auto">
							<div className="card-body d-flex align-items-center justify-content-between flex-wrap gap-2">
								<div className="d-flex align-items-center">
									<img src={IMAGES.Econimics} className="avatar avatar-sm rounded-circle" alt="" />
									<div className='clearfix ms-2'>
										<h5 className="mb-0">Business board pro<span className="badge badge-sm badge-danger light rounded ms-1">Active</span></h5>
										<span>Billing monthly | Next payment on 15/02/2023for$590.40</span>
									</div>
								</div>
								<div className='clearfix'>
									<Link to={"#"} className="btn btn-danger btn-sm me-2">Cancel plan</Link>
									<Link to={"#"} className="btn btn-primary btn-sm  ms-2">Update plan</Link>
								</div>
							</div>                            
						</div>
                        <div className="card h-auto">
                            <div className="card-header border-0 py-3">
                                <h4 className="card-title">Payment History</h4>
                            </div>	
                            <div className="card-body p-0 table-card-body pb-2">
                                <div className="table-responsive">
                                    <div id="customer-tblwrapper" className="dataTables_wrapper no-footer">
                                        <table id="empoloyees-tbl1" className="table ItemsCheckboxSec dataTable no-footer mb-0 table-sm-responsive">
                                            <thead className="table-light">
                                                <tr>
                                                    <th className="mw-100">REFERENCE</th>
                                                    <th className="mw-100">PRODUCT</th>
                                                    <th className="mw-100">STATUS</th>
                                                    <th className="mw-100">DATE</th>
                                                    <th className="mw-100">AMOUNT</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-nowrap">
                                                {tableData.map((item, index)=>(
                                                    <tr key={index}>
                                                        <td>{item.id}</td>
                                                        <td>{item.Product}</td>
                                                        <td><span className={`badge badge-sm light ${item.Status==="Pending" ? 'badge-danger' : item.Status==="Completed" ? 'badge-success' : 'badge-primary' }`}>
                                                            {item.Status}
                                                        </span></td>
                                                        <td> {item.Date}</td>
                                                        <td> ${item.Amount}</td>
                                                    </tr>
                                                ))}
                                            </tbody>                                
                                        </table>
                                        <div className="d-sm-flex text-center justify-content-between align-items-center">
                                            <div className="dataTables_info">
                                                Showing {activePag.current * sort + 1} to{" "}
                                                {data.length > (activePag.current + 1) * sort
                                                    ? (activePag.current + 1) * sort
                                                    : data.length}{" "}
                                                of {data.length} entries
                                            </div>
                                            <div
                                                className="dataTables_paginate paging_simple_numbers"
                                                id="example2_paginate"
                                            >
                                                <Link
                                                    className="paginate_button previous disabled"
                                                    to="/customer-profile"
                                                    onClick={() =>
                                                    activePag.current > 0 &&
                                                        onClick(activePag.current - 1)
                                                    }
                                                >
                                                    <i className="fa-solid fa-angle-left" />
                                                </Link>
                                                <span>
                                                    {paggination.map((number, i) => (
                                                    <Link
                                                        key={i}
                                                        to="/customer-profile"
                                                        className={`paginate_button  ${
                                                            activePag.current === i ? "current" : ""
                                                        } `}
                                                        onClick={() => onClick(i)}
                                                    >
                                                        {number}
                                                    </Link>
                                                    ))}
                                                </span>
                                                <Link
                                                    className="paginate_button next"
                                                    to="/customer-profile"
                                                    onClick={() =>
                                                        activePag.current + 1 < paggination.length &&
                                                        onClick(activePag.current + 1)
                                                    }
                                                >
                                                    <i className="fa-solid fa-angle-right" />
                                                </Link>
                                            </div>
                                        </div> 

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-9 col-xxl-8">
						<div className="card">
							<div className="card-header border-0">
								<h4 className="card-title">Payment Methods</h4>
							</div>
							<div className="card-body pt-0">
								<div className="row">
									<div className="col-xl-4 col-lg-4 col-md-5">
										<img src={IMAGES.Credit} alt="" className="w-100" />
									</div>
									<div className="col-xl-8 col-lg-8">
										<div className="row">
											<div className="col-xl-6 col-lg-6 col-sm-6">                                                
												<ul>
                                                    {cardData.map((item, ind)=>(
                                                        <li key={ind} className="d-flex align-items-center my-2 gap-2">
                                                            <h6 className="mb-0">{item.title} :</h6>
                                                            <span>{item.subtitle}</span>
                                                        </li>
                                                    ))}														
												</ul>
											</div>
											<div className="col-xl-6 col-lg-6 col-sm-6">
												<ul>
                                                    {cardData2.map((item, ind)=>(
                                                        <li key={ind} className="d-flex align-items-center my-2 gap-2">
                                                            <h6 className="mb-0">{item.title} :</h6>
                                                            <span >{item.subtitle} </span>
                                                        </li>
                                                    ))}														
												</ul>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>                    
                    <div className="col-xl-3 col-xxl-4">
						<div className="card">
							<div className="card-header border-0">
								<h4 className="card-title">Premium User</h4>
							</div>
							<div className="card-body pt-0">
								<div className="row g-2">
									<div className="col-6 col-sm-4 col-xl-6 col-xxl-4">
										<div className="text-bg-primary text-center p-2 rounded">
											<p className="m-0">Earnings <i className="fa-solid fa-arrow-down ms-2"/></p>
											<span>$50,585</span>
										</div>
									</div>
									<div className="col-6 col-sm-4 col-xl-6 col-xxl-4">
										<div className="text-bg-success text-center p-2 rounded">
											<p className="m-0">Project <i className="fa-solid fa-arrow-up ms-2"/></p>
											<span>415</span>
										</div>
									</div>
									<div className="col-12 col-sm-4 col-xl-12 col-xxl-4">
										<div className="text-bg-secondary text-center p-2 rounded">
											<p className="m-0">Hours <i className="fa-solid fa-arrow-up ms-2"/></p>
											<span>200</span>
										</div>
									</div>
								</div>
								<ul className="mt-2"> 
									<li className="d-flex justify-content-between py-1">
										<h6 className="mb-0">Account ID:</h6>
										<span>#5-658A555c</span>
									</li>
									<li className="d-flex justify-content-between py-1">
										<h6 className="mb-0">Billing Email:</h6>
										<span>demo@gmail.com</span>
									</li>
									<li className="d-flex justify-content-between py-1">
										<h6 className="mb-0">Billing Address:</h6>
										<span>Po.123 USA</span>
									</li>
									<li className="d-flex justify-content-between py-1">
										<h6 className="mb-0">Language:</h6>
										<span>English</span>
									</li>
									<li className="d-flex justify-content-between py-1">
										<h6 className="mb-0">Tax ID:</h6>
										<span>W3-52325</span>
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</div>
            <Modal className="modal fade" id="exampleModal3" show={editModal} onHide={setEditModal} centered>                
                <div className="modal-content">
                    <div className="modal-header ">
                        <h5 className="modal-title">Edit Your Profile</h5>
                        <button type="button" className="btn-close" onClick={()=>setEditModal(false)}></button>
                    </div>
                    <div className="modal-body">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-control mb-3" id="exampleInputEmail7"  placeholder="Enter email" />
                        <label className="form-label">Phone</label>                    
                        <input type="number" className="form-control mb-3" id="exampleInputEmail8"  placeholder="Enter No." />
                        <label className="form-label">Date Of Birth</label>                    
                        <input type="date" className="form-control mb-3" id="exampleInputEmail8"  placeholder="Enter No." />
                        <label className="form-label">Position</label>                           
                        <input type="text" className="form-control mb-3" id="exampleInputEmail9"  placeholder="Enter Position" />
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-danger light btn-sm" onClick={()=>setEditModal(false)}>Close</button>
                        <button type="button" className="btn btn-primary btn-sm">Save changes</button>
                    </div>
                </div>                
            </Modal>
        </>
    );
};

export default CustomerProfile;