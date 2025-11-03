import React, { Fragment, useReducer } from "react";
import { Button, Dropdown, Modal, Tab, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import LightGallery from 'lightgallery/react';
// import styles
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';


import profile from "../../../../assets/images/profile/profile.png";
import PageTitle from "../../../layouts/PageTitle";
import { IMAGES } from "../../../constant/theme";

const galleryBlog = [
	{image: IMAGES.Profile3}, {image: IMAGES.Profile4},
	{image: IMAGES.Profile2}, {image: IMAGES.Profile4},
	{image: IMAGES.Profile3}, {image: IMAGES.Profile2},
];
const mediaBlog = [
	{image: IMAGES.Profile5, title:"Collection of textile samples"},
	{image: IMAGES.Profile6, title:"Website Developer"},
	{image: IMAGES.Profile7, title:"Mern stack Developer"},
];
const initialState = false;
const reducer = (state, action) =>{
	switch (action.type){
		case 'sendMessage':
			return { ...state, sendMessage: !state.sendMessage }		
		case 'postModal':
			return { ...state, post: !state.post }
		case 'linkModal':
			return { ...state, link: !state.link }		
		case 'cameraModal':
			return { ...state, camera: !state.camera }		
		case 'replyModal':
			return { ...state, reply: !state.reply }
		default:
			return state	
	}	
}

const AppProfile = () => {		
	const [state, dispatch] = useReducer(reducer, initialState);
	return (
		<Fragment>
		  <PageTitle activeMenu="App Profile" motherMenu="Dashboard" />
			<div className="container-fluid">
				<div className="row">
					<div className="col-lg-12">
						<div className="card-profile card card-body p-2 pb-0">
							<div className="profile-head">
								<div className="photo-content">
									<div className="cover-photo rounded"></div>
								</div>
								<div className="p-sm-3 p-2 d-sm-flex w-100">
									<div className="profile-photo me-sm-3">
										<img src={profile} className="img-fluid rounded-circle border border-4 border-white" alt="profile"/>
									</div>
									<div className="d-flex w-100 py-2 py-sm-0">
										<div className="d-flex flex-wrap w-100 gap-3">
											<div className="clearfix">
												<h5 className="mb-0">Mitchell C. Shay</h5>
												<span>UX / UI Designer</span>
											</div>
											<div className="clearfix">
												<h5 className="mb-0">hello@email.com</h5>
												<span>Email</span>
											</div>
										</div>
										<Dropdown className="ms-auto">
											<Dropdown.Toggle
												variant="primary"
												className="btn btn-sm btn-square btn-primary light i-false"												
											>
												<i className="fa-solid fa-ellipsis"/>
											</Dropdown.Toggle>
											<Dropdown.Menu className="" align="end">
												<Dropdown.Item className="dropdown-item">
													<i className="fa fa-user-circle text-primary me-2" />
													View profile
												</Dropdown.Item>
												<Dropdown.Item className="dropdown-item">
													<i className="fa fa-users text-primary me-2" />
													Add to close friends
												</Dropdown.Item>
												<Dropdown.Item className="dropdown-item">
													<i className="fa fa-plus text-primary me-2" />
													Add to group
												</Dropdown.Item>
												<Dropdown.Item className="dropdown-item">
													<i className="fa fa-ban text-primary me-2" />
													Block
												</Dropdown.Item>
											</Dropdown.Menu>
										</Dropdown>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="row">
					<div className="col-xl-4 col-xxl-4">
						<div className="row">
							<div className="col-lg-12">
								<div className="card">
									<div className="card-body">
										<div className="profile-statistics">
											<div className="text-center">
												<div className="row">
													<div className="col">
														<h3 className="m-b-0">150</h3><span>Follower</span>
													</div>
													<div className="col">
														<h3 className="m-b-0">140</h3> <span>Place Stay</span>
													</div>
													<div className="col">
														<h3 className="m-b-0">45</h3> <span>Reviews</span>
													</div>
												</div>
												<div className="mt-4">
													<Link to="#" className="btn btn-primary mb-1 me-1">Follow</Link>
													<Link to={"#"} className="btn btn-primary mb-1 ms-1" onClick={() => dispatch({type:'sendMessage'})}>Send Message</Link>
												</div>
											</div>										
										</div>
									</div>
								</div>
							</div>	
							<div className="col-xl-12">
								<div className="card">
									<div className="card-header border-0 pb-0">
										<h4 className="card-title">Today Highlights</h4>
									</div>	
									<div className="card-body">										
										<img  src={IMAGES.Profile1}  alt="profile" className="img-fluid mb-3 w-100 rounded" />
										<h5><Link to="#">Darwin Creative Agency Template </Link></h5>
										<p className="mb-0">
											A small river named Duden flows by their place and supplies
											it with the necessary regelialia. It is a paradisematic
											country, in which roasted parts of sentences fly into your
											mouth.
										</p>
										
									</div>	
								</div>
							</div>
							<div className="col-xl-12">
								<div className="card">
									<div className="card-header border-0 pb-0">
										<h5 className="card-title ">Interest</h5>
									</div>
									<div className="card-body">												
										<LightGallery												
											speed={500}
											plugins={[lgThumbnail, lgZoom]}
											elementClassNames="row g-1"
										>											
											{galleryBlog.map((item,index)=>(
												<div data-src={item.image} className="col-4 cursor-pointer" key={index}>
													<img className="img-fluid rounded" src={item.image} alt="gallery"/>
												</div>
											))}
										</LightGallery>												
										
									</div>	
								</div>
							</div>	
							<div className="col-xl-12">
								<div className="card">
									<div className="card-header border-0 pb-0">
										<h5 className="card-title">Our Latest News</h5>
									</div>	
									<div className="card-body py-3">										
										{mediaBlog.map((item, index)=>(
											<div className="d-flex py-2 align-items-center" key={index}>
												<img src={item.image} alt="textile" className="avatar avatar-lg rounded" />
												<div className="ms-3">
													<h6 className="mb-1"><Link to="#">{item.title}</Link></h6>
													<p className="mb-0">I shared this on my fb wall a few months back, and I thought.</p>
												</div>
											</div>
										))}											
										
									</div>	
								</div>
							</div>	
						</div>	
					</div>	
					<div className="col-xl-8 col-xxl-8">
						<div className="card h-auto">
							<Tab.Container defaultActiveKey='Posts'>					
								<div className="card-header">
									<Nav as='ul' className="nav-underline card-header-tabs">
										<Nav.Item as='li' className="nav-item">
											<Nav.Link to="#my-posts" eventKey='Posts'>Posts</Nav.Link>
										</Nav.Item>
										<Nav.Item as='li' className="nav-item">
											<Nav.Link to="#about-me"  eventKey='About'>About Me</Nav.Link>
										</Nav.Item>
										<Nav.Item as='li' className="nav-item">
											<Nav.Link to="#profile-settings" eventKey='Setting'>Setting</Nav.Link>
										</Nav.Item>
									</Nav>
								</div>
								<div className="card-body">								
									<Tab.Content>
										<Tab.Pane id="my-posts"  eventKey='Posts'>											
											<div className="clearfix mb-4">
												<textarea name="textarea" id="textarea" rows={5} className="form-control" placeholder="Please type what you want...." defaultValue={""}/>
												<div className="mt-3">
													<Link to={"#"} className="btn btn-square btn-primary light me-1"  onClick={() => dispatch({type:'linkModal'})}>
														<i className="fa fa-link m-0" />{" "}
													</Link>
													{/* Modal */}
													
													<Link to={"#"} className="btn btn-square btn-primary light me-1"  data-target="#cameraModal" onClick={() => dispatch({type:'cameraModal'})}>
														<i className="fa fa-camera m-0" />{" "}
													</Link>
													{/* Modal */}
													
													<Link to={"#"} className="btn btn-primary me-1" data-target="#postModal" onClick={() => dispatch({type:'postModal'})}>Post</Link>
													{/* Modal */}
												</div>												
											</div>
		
											<div className="pb-5">
												<img src={IMAGES.Profile8} alt="" className="img-fluid w-100 rounded" />
												<div className="mt-3">
													<h3><Link to="#">Journey of self-discovery unfolds</Link></h3>
													<p>Every step forward brings a clearer view of the path ahead, embracing lessons learned and connections made along the way. Every step forward brings a clearer view of the path ahead, embracing lessons learned and connections made along the way.</p>
													<button className="btn btn-primary me-1">
														<i className="fa fa-heart" /> Like 
													</button>
													<button className="btn btn-secondary" onClick={() => dispatch({type:'replyModal'})}>
														<i className="fa fa-reply" /> Reply
													</button>
												</div>
											</div>
											<div className="pb-5">
												<img src={IMAGES.Profile9} alt="" className="img-fluid w-100 rounded" />
												<div className="mt-3">
													<h3><Link to="#">Ideas taking vibrant form </Link></h3>													
													<p>A spark ignites, then a concept takes root, nurtured by curiosity and crafted with passion, bringing new possibilities to life. A spark ignites, then a concept takes root, nurtured by curiosity and crafted with passion, bringing new possibilities to life.</p>
													<button className="btn btn-primary me-1">
														<i className="fa fa-heart" /> Like
													</button>
													<button className="btn btn-secondary" onClick={() => dispatch({type:'replyModal'})}>
														<i className="fa fa-reply" /> Reply
													</button>
												</div>
											</div>
											<div className="pb-4">
												<img src={IMAGES.Profile8} alt="" className="img-fluid  w-100 rounded" />
												<div className="mt-3">													
													<h3 className="text-black"> <Link to="#">New horizons beckon daily</Link></h3>													
													<p>With an open mind and a curious spirit, each day presents an opportunity to explore uncharted territories and embrace fresh perspectives. With an open mind and a curious spirit, each day presents an opportunity to explore uncharted territories and embrace fresh perspectives.</p>
													<button className="btn btn-primary me-1">
														<i className="fa fa-heart" /> Like
													</button>
													<button className="btn btn-secondary" onClick={() => dispatch({type:'replyModal'})}>
														<i className="fa fa-reply" /> Reply
													</button>
												</div>
											</div>												
										</Tab.Pane>
										<Tab.Pane id="about-me" eventKey='About'>
											<div className="pt-4 border-bottom-1 pb-3">
												<h4 className="text-primary">About Me</h4>
												<p className="mb-2">A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart. I am alone, and feel the charm of existence was created for the bliss of souls like mine.I am so happy, my dear friend, so absorbed in the exquisite sense of mere tranquil existence, that I neglect my talents.</p>
												<p>A collection of textile samples lay spread out on the table - Samsa was a travelling salesman - and above it there hung a picture that he had recently cut out of an illustrated magazine and housed in a nice, gilded frame.</p>
											</div>
											<div className="py-3 border-top border-bottom">
												<h4 className="text-primary mb-2">Skills</h4>
												<Link to="#" className="btn btn-primary light btn-sm mb-1 me-1"> Admin</Link>
												<Link to="#" className="btn btn-primary light btn-sm mb-1 me-1"  style={{direction: "ltr"}}> Dashboard</Link>
												<Link to="#" className="btn btn-primary light btn-sm mb-1 me-1">Photoshop</Link>
												<Link to="#" className="btn btn-primary light btn-sm mb-1 me-1" style={{direction: "ltr"}}>Bootstrap</Link>
												<Link to="#" className="btn btn-primary light btn-sm mb-1 me-1">Responsive</Link>
												<Link to="#" className="btn btn-primary light btn-sm mb-1">Crypto</Link>
											</div>
											<div className="py-3 border-bottom">
												<h4 className="text-primary mb-2">Language</h4>
												<Link to="#" className="badge light badge-primary me-1">English</Link>
												<Link to="#" className="badge light badge-primary me-1">French</Link>
												<Link to="#" className="badge light badge-primary">Bangla</Link>
											</div>
											<div className="py-3 px-4 bg-primary-subtle text-dark rounded mt-3">
												<h4 className="text-primary mb-4">Personal Information</h4>
													<div className="row mb-2">
													<div className="col-md-3 col-sm-4">
														<h5>Name <span className="float-sm-end">:</span></h5>
													</div>
													<div className="col-md-9 col-sm-8">
														<span>Mitchell C.Shay</span>
													</div>
												</div>
												<div className="row mb-2">
													<div className="col-md-3 col-sm-4">
														<h5>Email <span className="float-sm-end">:</span></h5>
													</div>
													<div className="col-md-9 col-sm-8">
														<span>example@examplel.com</span>
													</div>
												</div>
												<div className="row mb-2">
													<div className="col-md-3 col-sm-4">
														<h5>Availability <span className="float-sm-end">:</span></h5>
													</div>
													<div className="col-md-9 col-sm-8">
														<span>Full Time (Free Lancer)</span>
													</div>
												</div>
												<div className="row mb-2">
													<div className="col-md-3 col-sm-4">
														<h5>Age <span className="float-sm-end">:</span></h5>
													</div>
													<div className="col-md-9 col-sm-8">
														<span>27</span>
													</div>
												</div>
												<div className="row mb-2">
													<div className="col-md-3 col-sm-4">
														<h5>Location <span className="float-sm-end">:</span></h5>
													</div>
													<div className="col-md-9 col-sm-8">
														<span>Rosemont Avenue Melbourne, Florida</span>
													</div>
												</div>
												<div className="row mb-2">
													<div className="col-md-3 col-sm-4">
														<h5>Year Experience <span className="float-sm-end">:</span></h5>
													</div>
													<div className="col-md-9 col-sm-8">
														<span>07 Year Experiences</span>
													</div>
												</div>
											</div>
										</Tab.Pane>
										<Tab.Pane id="profile-settings" eventKey='Setting'>
											<h4 className="text-primary">Account Setting</h4>
											<form>
												<div className="row">
													<div className="mb-3 col-md-6">
														<label className="form-label">Email</label>
														<input type="email" placeholder="Email" className="form-control" />
													</div>
													<div className="mb-3 col-md-6">
														<label className="form-label">Password</label>
														<input type="password" autoComplete="current-password" placeholder="Password" className="form-control" />
													</div>
													<div className="mb-3 col-md-12">													
														<label className="form-label">Address</label>
														<input type="text" placeholder="1234 Main St" className="form-control" />
													</div>
													<div className="mb-3 col-md-12">
														<label className="form-label">Address 2</label>
														<input type="text" placeholder="Apartment, studio, or floor" className="form-control" />
													</div>
													<div className="mb-3 col-md-4">
														<label className="form-label">City</label>
														<input type="text" className="form-control" />
													</div>
													<div className="mb-3 col-md-4">
														<label className="form-label">State</label>
														<select className="selectpicker form-select" >
															<option defaultValue="Choose...">Choose...</option>
															<option>Option 1</option>
															<option>Option 2</option>
															<option>Option 3</option>
														</select>
													</div>
													<div className="mb-3 col-md-4">
														<label className="form-label">Zip</label>
														<input type="number" className="form-control type-number" />
													</div>
													<div className="mb-3 col-md-12">													
														<div className="form-check custom-checkbox">
															<input type="checkbox" className="form-check-input" id="gridCheck" />
															<label className="form-check-label" htmlFor="gridCheck"> Check me out</label>
														</div>
													</div>
													<div className="col-md-12">
														<button className="btn btn-primary" type="submit">Sign in</button>
													</div>
												</div>
											</form>
										</Tab.Pane>
									</Tab.Content>	
								</div>
							</Tab.Container>								
						</div>
					</div>
				</div>
			</div>
		  {/* send Modal */}
			  <Modal className="modal fade" show={state.sendMessage} onHide={()=>dispatch({type:'sendMessage'})} centered>
				<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title">Send Message</h5>
						<Button variant="" type="button" className="btn-close" data-dismiss="modal" onClick={() => dispatch({type:'sendMessage'})}></Button>
					</div>
					<div className="modal-body">
						<form className="comment-form" onSubmit={(e) => { e.preventDefault(); dispatch({type:'sendMessage'}); }}>
							<div className="row">
								<div className="col-lg-6 mb-3">									
									<label htmlFor="author" className="form-label">  Name <span className="required">*</span> </label>
									<input type="text" className="form-control" defaultValue="Author" name="Author" placeholder="Author" />									
								</div>
								<div className="col-lg-6 mb-3">									
									<label htmlFor="email" className="form-label"> Email <span className="required">*</span></label>
									<input type="text" className="form-control" defaultValue="Email" placeholder="Email" name="Email"/>									
								</div>
								<div className="col-lg-12 mb-3">									
									<label htmlFor="comment" className="form-label">Comment</label>
									<textarea rows={4} className="form-control" name="comment" placeholder="Comment" defaultValue={""}/>									
								</div>
								<div className="col-lg-12 mb-3">									
									<input type="submit" value="Post Comment" className="submit btn btn-primary" name="submit"/>								
								</div>
							</div>
						</form>
					</div>
				</div>
			</Modal>
		  {/* Post Modal */}
			  <Modal show={state.post} className="modal fade" id="postModal" onHide={() => dispatch({type:'postModal'})} centered>
				<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title">Post</h5>
						<Button variant=""  type="button" className="btn-close" data-dismiss="modal" onClick={() => dispatch({type:'postModal'})} ></Button>
						
					</div>
					<div className="modal-body">
						<textarea name="textarea" id="textarea" cols={30} rows={5} className="form-control mb-2 bg-transparent" placeholder="Please type what you want...." defaultValue={""}/>
						<Link className="btn btn-primary btn-rounded mt-1" to="/app-profile">Post</Link>
					</div>
				</div>
			</Modal>
			 {/* Link Modal */}
			  <Modal show={state.link}  className="modal fade post-input" id="linkModal" onHide={() => dispatch({type:'linkModal'})} centered>
				<>
					<div className="modal-header">
						<h5 className="modal-title">Social Links</h5>
						<button type="button" className="btn-close" data-dismiss="modal" onClick={() => dispatch({type:'linkModal'})}>
						</button>
					</div>
					<div className="modal-body">
						<div className="d-flex gap-2">
							<Link to={"#"} className="btn btn-square btn-facebook btn-sm"><i className="fa-brands fa-facebook-f"/></Link>
							<Link to={"#"} className="btn btn-square btn-skype btn-sm"><i className="fa-brands fa-skype"/></Link>
							<Link to={"#"} className="btn btn-square btn-linkedin btn-sm"><i className="fa-brands fa-linkedin-in"/></Link>
							<Link to={"#"} className="btn btn-square btn-instagram btn-sm"><i className="fa-brands fa-instagram"/></Link>
							<Link to={"#"} className="btn btn-square btn-primary btn-sm"><i className="fa fa-rss"/></Link>
						</div>						
					</div>
				</>
			</Modal>
			 {/* Camera Modal */}
			  <Modal show={state.camera}  className="modal fade" id="cameraModal" onHide={() => dispatch({type:'cameraModal'})} centered>
				<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title">Upload images</h5>
						<button type="button" className="btn-close" data-dismiss="modal" onClick={() => dispatch({type:'cameraModal'})}>
						</button>
					</div>
					<div className="modal-body">						
						<div className="input-group custom_file_input mb-3">
							<span className="input-group-text border-0">Upload</span>
							<div className="form-file">
								<input type="file" className="form-file-input form-control rounded-0 rounded-end width370" />
							</div>
						</div>
					</div>
				</div>
			</Modal>
			 {/* Reply Modal */}
			  <Modal   show={state.reply}  className="modal fade" id="replyModal" onHide={()=>dispatch({type:'replyModal'})} centered>
				<>
					<div className="modal-header">
						<h5 className="modal-title">Post Reply</h5>
						<button type="button" className="btn-close"  onClick={() => dispatch({type:'replyModal'})}></button>
					</div>
					<div className="modal-body">
						<form>
							<textarea className="form-control" rows="4">Message</textarea>
						</form>
					</div>
					<div className="modal-footer">
						<button type="button" className="btn btn-danger light"  onClick={() => dispatch({type:'replyModal'})}>Close</button>
						<button type="button" className="btn btn-primary">Reply</button>
					</div>
				</>
			</Modal>
		</Fragment>
	  );
};

export default AppProfile;
