import { Fragment,  useState } from "react";
import { Link } from "react-router-dom";
import DropFile from "./DropFile";

const Compose = () => {
	const [openMenu, setOpenMenu] = useState(false);
  return (
    <Fragment>		
			<div className="container-full">
				<div className="card border-0 mb-0">
					<div className="card-body p-0">
						<div className="row gx-0">
							{/* <!-- Start - Email Sidebar --> */}
							<div className={`col-xxl-2 col-xl-3 col-lg-4 email-left-body ${ openMenu ? "active" : ""}`}>
								<div className="email-left-column ic-scroll" id="email-left">
									<div className="mb-4">
										<Link to={"#"} className="btn btn-lg btn-dark w-100"><i className="fa-solid fa-plus"/> Compose Email</Link>
									</div>
									<div className="mail-list-group">
										<Link to="/email-inbox" className="list-group-item active">
											<i className="fa-regular fa-envelope"/> Inbox
											<span className="badge badge-purple badge-sm float-end rounded">2</span>
										</Link>
										<Link to={"#"} className="list-group-item">
											<i className="fa-regular fa-paper-plane"/> Sent
										</Link> 	
										<Link to={"#"} className="list-group-item">
											<i className="fa-regular fa-star"/> Favorite
										</Link>
										<Link to={"#"} className="list-group-item">
											<i className="fa-regular fa-file"/> Draft
										</Link>
										<Link to={"#"} className="list-group-item">
											<i className="fa-solid fa-tag"/> Important
										</Link>
										<Link to={"#"} className="list-group-item">
											<i className="fa-regular fa-clock"/> Scheduled
										</Link>
									</div>
									<div className="mail-list-group">
										<h5 className="mb-3 px-3">Categories</h5>
										<Link to="/email-inbox" className="list-group-item opacity-75"> <i className="fa fa-circle text-primary"/> Work </Link>
										<Link to="/email-inbox" className="list-group-item opacity-75"> <i className="fa fa-circle text-purple"/> Private </Link>
										<Link to="/email-inbox" className="list-group-item opacity-75"> <i className="fa fa-circle text-success"/> Support </Link>
										<Link to="/email-inbox" className="list-group-item opacity-75"> <i className="fa fa-circle text-primary text-danger"/> Social </Link>
									</div>
								</div>
							</div>

							{/* <!-- Start - Compose Email --> */}
							<div className="col-xxl-10 col-xl-9 col-lg-8">
								<div className="email-right-column">
									<div className="compose-wrapper" id="compose-content">
										<div className="align-items-center justify-content-between d-flex d-lg-none mb-3">
											<h4 className="mb-0">Email</h4>
											<Link to={"#"} className={`mobile-email-panel btn btn-square btn-primary light btn-sm ${ openMenu ? "active" : ""}`}
												onClick={()=>setOpenMenu(!openMenu)}
											>
												<i className="fa-solid fa-list-ul"/>
											</Link>
										</div>
										<div className="compose-content">
											<form action="#">
												<div className="row">
													<div className="col-sm-12 mb-3">
														<input type="text" className="form-control" placeholder="To" />
													</div>
													<div className="col-sm-12 mb-3">
														<input type="text" className="form-control" placeholder="Subject" />
													</div>
													<div className="col-sm-12 mb-3">
														<textarea className="form-control" rows="7" placeholder="Type Message"></textarea>
													</div>
												</div>
											</form>
											{/* <h5 className="mt-2 mb-3"><i className="fa fa-paperclip me-1"/> Attatchment</h5>
											<form action="#" className="dropzone">
												<div className="fallback">																													
													<DropFile /> 
												</div>
											</form> */}
										</div>
										<div className="mt-4">
											<button className="btn btn-danger light" type="button"><i className="fa fa-times"/> Discard</button>
											<button className="btn btn-primary ms-2" type="button"><i className="fa fa-paper-plane"/> Send</button>
										</div>
									</div>
								</div>
							</div>

						</div>
					</div>
				</div>
			</div>			
    </Fragment>
  );
};

export default Compose;
