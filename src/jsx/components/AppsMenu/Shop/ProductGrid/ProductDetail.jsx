import React, { useState } from "react";
import { Modal, Nav, Tab } from "react-bootstrap";
import { Link } from "react-router-dom";
//

import product1 from "../../../../../assets/images/product/1.jpg";
import product2 from "../../../../../assets/images/product/2.jpg";
import product3 from "../../../../../assets/images/product/3.jpg";
import product4 from "../../../../../assets/images/product/4.jpg";
import tab1 from "../../../../../assets/images/tab/1.jpg";
import tab2 from "../../../../../assets/images/tab/2.jpg";
import tab3 from "../../../../../assets/images/tab/3.jpg";
import tab4 from "../../../../../assets/images/tab/4.jpg";
import PageTitle from "../../../../layouts/PageTitle";
import { IMAGES } from "../../../../constant/theme";


const ProductDetail = () => {
	const [reviewToggle, setReviewToggle] = useState(false);
	
  return (
    <>
      <PageTitle motherMenu="Dashboard" activeMenu="Product Details" />
	  	<div className="container-fluid">
			<div className="row">
				<div className="col-lg-12">
					<div className="card">
						<div className="card-body">
							<div className="row">
								<div className="col-xxl-3 col-xl-4 col-md-5 mb-2">
								{/* Tab panes */}
									<Tab.Container defaultActiveKey="first">
										<Tab.Content>
											<Tab.Pane eventKey="first">
												<img className="img-fluid rounded" src={product1} alt="" />
											</Tab.Pane>
											<Tab.Pane eventKey="second">
												<img className="img-fluid rounded" src={product2} alt="" />
											</Tab.Pane>
											<Tab.Pane eventKey="third">
												<img className="img-fluid rounded" src={product3} alt="" />
											</Tab.Pane>
											<Tab.Pane eventKey="four">
												<img className="img-fluid rounded" src={product4} alt="" />
											</Tab.Pane>
										</Tab.Content>									
										{/* Nav tabs */}
										<Nav as="ul" className="nav nav-pills nav-pills-light nav-pills-sm flex-nowrap mt-2" role="tablist">
											<Nav.Item as="li">
												<Nav.Link as="a" eventKey="first" to="#first" className="p-1">
													<img className="rounded" src={tab1} alt=""  />
												</Nav.Link>
											</Nav.Item>
											<Nav.Item as="li">
												<Nav.Link as="a" eventKey="second" to="#second" className="p-1">
													<img className="rounded" src={tab2} alt="" />
												</Nav.Link>
											</Nav.Item>
											<Nav.Item as="li">
												<Nav.Link as="a" eventKey="third" to="#third" className="p-1">
													<img  className="rounded" src={tab3} alt="" />
												</Nav.Link>
											</Nav.Item>
											<Nav.Item as="li">
												<Nav.Link as="a" to="#for" eventKey="four" className="p-1">
													<img  className="rounded" src={tab4} alt="" />
												</Nav.Link>
											</Nav.Item>
										</Nav>										
									</Tab.Container>
								</div>
							{/*Tab slider End*/}
							<div className="col-xxl-9 col-xl-8 col-md-7 pt-3">
								<h3 className="fw-semibold mb-1">Spaghetti Strap Summer Dress</h3>
								<div className="d-flex gap-2 mb-2 flex-wrap">
									<ul className="d-flex align-items-start gap-1">
										<li className="text-orange"><i className="fa fa-star"></i></li>
										<li className="text-orange"><i className="fa fa-star"></i></li>
										<li className="text-orange"><i className="fa fa-star"></i></li>
										<li className="text-orange"><i className="fa fa-star"></i></li>
										<li className="text-orange"><i className="fa fa-star"></i></li>
									</ul>
									<span className="ms-2">(34 reviews) / </span><Link to="#" className="text-decoration-underline" onClick={() => setReviewToggle(true)}>Write a review?</Link>
								</div>
								<span className="fs-3 fw-semibold text-primary mb-3 d-block">$325.00</span>
								<ul className="small mb-3">
									<li className="mb-1">
										<span className="fw-medium text-dark me-1">Availability:</span> In Stock <i className="fa fa-shopping-basket text-success"></i>
									</li>
									<li className="mb-1">
										<span className="fw-medium text-dark me-1">Product Code:</span> 0405689
									</li>
									<li className="mb-1">
										<span className="fw-medium text-dark me-1">Brand:</span> Lee
									</li>
								</ul>
								<p>
									<span className="small fw-medium text-dark me-1">Product Tags:</span>
									<span className="badge badge-success badge-sm light me-1">Bags</span>
									<span className="badge badge-success badge-sm light me-1">Clothes</span>
									<span className="badge badge-success badge-sm light me-1">Shoes</span>
									<span className="badge badge-success badge-sm light">Dresses</span>
								</p>
								<p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing.</p>
								<div className="d-flex align-items-center gap-3 flex-wrap mb-3">
									<h6 className="mb-0">Select size</h6>
									<div className="d-flex gap-1" role="group" aria-label="Basic radio toggle button group">
										<input type="radio" className="btn-check" name="btnradio" id="btnradio1" defaultChecked />
										<label className="btn btn-outline-primary btn-sm btn-square" htmlFor="btnradio1">XS</label>

										<input type="radio" className="btn-check" name="btnradio" id="btnradio2" />
										<label className="btn btn-outline-primary btn-sm btn-square" htmlFor="btnradio2">SM</label>

										<input type="radio" className="btn-check" name="btnradio" id="btnradio3" />
										<label className="btn btn-outline-primary btn-sm btn-square" htmlFor="btnradio3">MD</label>

										<input type="radio" className="btn-check" name="btnradio" id="btnradio4" />
										<label className="btn btn-outline-primary btn-sm btn-square" htmlFor="btnradio4">LG</label>
										
										<input type="radio" className="btn-check" name="btnradio" id="btnradio5" />
										<label className="btn btn-outline-primary btn-sm btn-square" htmlFor="btnradio5">XL</label>
									</div>
								</div>
								<div className="d-flex gap-2">
									<input type="number" name="num" className="form-control type-number width120" defaultValue="1" />
									<Link to={"#"} className="btn btn-primary"><i className="fa fa-shopping-basket me-2" /> Addto cart</Link>
								</div>
							</div>								
							</div>
						</div>
					</div>
				</div>
				{/* review */}
				<Modal show={reviewToggle} onHide={setReviewToggle} centered>
				<>
					<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title">Review</h5>
						<button
						type="button"
						onClick={() => setReviewToggle(false)}
						className="btn-close"
						data-dismiss="modal"
						>
						</button>
					</div>
					<div className="modal-body">
						<form
						onSubmit={(e) => {
							e.preventDefault();
							setReviewToggle(false);
						}}
						>
						<div className="text-center mb-4">
							<img
								className="img-fluid rounded"
								width={78}
								src={IMAGES.middleavatar3}
								alt="DexignZone"
							/>
						</div>
						<div className="form-group">
							<div className="rating-widget mb-4 text-center">
							{/* Rating Stars Box */}
							<div className="rating-stars">
								<ul
								id="stars"
								className="d-flex justify-content-center align-items-center"
								>
									<li>
										<i className="fa fa-star me-1" />
									</li>{" "}
									<li>
										<i className="fa fa-star me-1" />
									</li>{" "}
									<li>
										<i className="fa fa-star me-1" />
									</li>{" "}
									<li>
										<i className="fa fa-star me-1" />
									</li>{" "}
									<li>
										<i className="fas fa-star-half-alt" />
									</li>{" "}
								</ul>
							</div>
							</div>
						</div>
						<div className="form-group mb-3">
							<textarea
							className="form-control"
							placeholder="Comment"
							rows={5}
							defaultValue={""}
							/>
						</div>
						<button className="btn btn-success w-100">RATE</button>
						</form>
					</div>
					</div>
				</>
				</Modal>
			</div>
		</div>
    </>
  );
};

export default ProductDetail;
