import { useReducer } from "react";
import { Link } from "react-router-dom";
import { Dropdown, Button, Modal } from "react-bootstrap";


import LightGallery from 'lightgallery/react';
// import styles
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';

/// Image
import profile01 from "../../../../assets/images/profile/1.jpg";

import profile08 from "../../../../assets/images/profile/8.jpg";
import profile from "../../../../assets/images/profile/profile.png";
import PageTitle from "../../../layouts/PageTitle";
import { IMAGES } from "../../../constant/theme";

const galleryBlog = [
  { image: IMAGES.Profile3 }, { image: IMAGES.Profile4 },
  { image: IMAGES.Profile2 }, { image: IMAGES.Profile4 },
  { image: IMAGES.Profile3 }, { image: IMAGES.Profile2 },
];

const mediaBlog = [
  { image: IMAGES.Profile5, title:"Collection of textile samples" },
  { image: IMAGES.Profile6, title:"Website Developer" },
  { image: IMAGES.Profile7, title:"Mern stack Developer" },
];

const initialState = false;
const reducer = (state, action) => {
  switch (action.type) {
    case 'sendMessageOpen':
      return { ...state, sendMessage: true }
    case 'sendMessageClose':
      return { ...state, sendMessage: false }

    default:
      return state
  }
}

const PostDetails = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <PageTitle
        activeMenu="Post Details"
        motherMenu="Dashboard"
      />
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
                    <img src={profile} className="img-fluid rounded-circle border border-4 border-white" alt="profile" />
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
                        <i className="fa-solid fa-ellipsis" />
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
        </div>{" "}
        <div className="row">
          <div className="col-xl-4 col-xxl-4">
            <div className="row">
              <div className="col-xl-12">
                <div className="card">                  
                  <div className="card-body text-center">
										<div className="row">
											<div className="col">
												<span className="mb-0 d-block h2">150</span>
												<span>Follower</span>
											</div>
											<div className="col">
												<span className="mb-0 d-block h2">140</span>
												<span>Place Stay</span>
											</div>
											<div className="col">
												<span className="mb-0 d-block h2">45</span>
												<span>Reviews</span>
											</div>
										</div>
										<div className="mt-4">
											<Link to={"#"} className="btn btn-primary mb-1 me-1">Follow</Link>
											<Link to={"#"} className="btn btn-primary mb-1"  onClick={() => dispatch({ type: 'sendMessageOpen' })}>Send Message</Link>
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
										<img src={IMAGES.Profile1} alt="" className="img-fluid mb-3 w-100 rounded" />
										<h5><a href="post-details.html">Darwin Creative Agency Theme</a></h5>
										<p className="mb-0">A small river named Duden flows by their place and supplies it with the necessary regelialia. It is a paradisematic country, in which roasted parts of sentences fly into your mouth.</p>
									</div>
								</div>
              </div>
              <div className="col-xl-12">
                <div className="card">
                  <div className="card-header border-0 pb-0">
                    <h5 className="card-title">Interest</h5>
                  </div>
                  <div className="card-body">                    
                      <LightGallery
                        speed={500}
                        plugins={[lgThumbnail, lgZoom]}
                        elementClassNames="row g-1"
                      >
                        {galleryBlog.map((item, index) => (
                          <div data-src={item.image} className="col-4 cursor-pointer" key={index}>
                            <img className="img-fluid rounded" src={item.image} alt="gallery" />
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
                    
                      {mediaBlog.map((item, index) => (
                        <div className="d-flex py-2 align-items-center" key={index}>
                          <img src={item.image} alt="" className="avatar avatar-lg rounded" />
                          <div className="ms-3">
                            <h5 className="mb-1"><Link to="#">{item.title}</Link></h5>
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
            <div className="card">
              <div className="card-body">
                
                  <h2 className="mb-1">Collection of textile samples lay spread</h2>

                  <ul className="mb-4 d-flex flex-wrap">
                    <li className="me-3">By Admin</li>
                    <li className="me-3"><i className="far fa-calendar-plus me-2" />18 Nov 2020</li>
                    <li className=""><i className="far fa-comment me-2" />28</li>
                  </ul>

                  <img src={profile08} alt="" className="img-fluid mb-3 w-100 rounded" />
                  <p>A wonderful serenity has take possession of my entire soul like these sweet morning of spare which enjoy whole heart.A wonderful serenity has take possession of my entire soul like these sweet morning of spare which enjoy whole heart.</p>
                  <p>A collection of textile samples lay spread out on the table - Samsa was a travelling salesman - and above it there hung a picture that he had recently cut out of an illustrated magazine and housed in a nice, gilded frame.</p>
                  <figure className="bg-primary-subtle border-start border-3 border-primary p-3 rounded text-dark">
                    <blockquote className="blockquote">
                      <p>A well-known quote, contained in a blockquote element.</p>
                    </blockquote>
                    <figcaption className="blockquote-footer mb-0">
                      Someone famous in <cite title="Source Title">Source Title</cite>
                    </figcaption>
                  </figure>
								  <p>A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart. I am alone, and feel the charm of existence was created for the bliss of souls like mine.I am so happy, my dear friend, so absorbed in the exquisite sense of mere tranquil existence, that I neglect my talents.</p>

                  <div className="py-3 my-4 border-top border-bottom">
                    <h4 className="text-primary mb-2">Skills</h4>
                    <Link to="#" className="btn btn-primary light btn-sm mb-1 me-1">Admin</Link>
                    <Link to="#" className="btn btn-primary light btn-sm mb-1 me-1" > Dashboard</Link>
                    <Link to="#" className="btn btn-primary light btn-sm mb-1 me-1"> Photoshop</Link>
                    <Link to="#" className="btn btn-primary light btn-sm mb-1 me-1"> Bootstrap</Link>
                    <Link to="#" className="btn btn-primary light btn-sm mb-1 me-1"> Responsive</Link>
                    <Link to="#" className="btn btn-primary light btn-sm mb-1 me-1"> Crypto</Link>
                  </div>
                  <div className="comment-respond" id="respond">
                      <h4 className="comment-reply-title text-primary mb-3" id="reply-title">Leave a Reply </h4>
                      <form className="comment-form" id="commentform" method="post">
                        <div className="row"> 
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <label htmlFor="author" className="form-label">Name <span className="required">*</span></label>
                              <input type="text" className="form-control" defaultValue="Author" name="Author" placeholder="Author" id="author" />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <label htmlFor="email" className="form-label">Email <span className="required">*</span></label>
                              <input type="text" className="form-control" defaultValue="Email" placeholder="Email" name="Email" id="email" />
                            </div>
                          </div>
                          <div className="col-lg-12">
                            <div className="mb-3">
                              <label htmlFor="comment" className="form-label">Comment</label>
                              <textarea rows="6" className="form-control" name="comment" placeholder="Comment" id="comment"></textarea>
                            </div>
                          </div>
                          <div className="col-lg-12">
                            <input type="submit" defaultValue="Post Comment" className="submit btn btn-primary" id="submit" name="submit" />
                          </div>
                        </div>
                      </form>
                  </div>                  
                </div>                
              
            </div>
          </div>
        </div>
      </div>
      {/* send Modal */}
      <Modal  show={state.sendMessage} centered onHide={() => dispatch({ type: 'sendMessageClose' })}>        
          <div className="modal-header">
              <h5 className="modal-title">Send Message</h5>
              <Button variant="" type="button" className="btn-close" data-dismiss="modal" onClick={() => dispatch({ type: 'sendMessageClose' })}></Button>
          </div>
          <div className="modal-body">
            <form className="comment-form" onSubmit={(e) => { e.preventDefault(); dispatch({ type: 'sendMessageClose' }); }}>
              <div className="row">
                <div className="col-lg-6 mb-3">                  
                    <label htmlFor="author" className="form-label">  Name <span className="required">*</span> </label>
                    <input type="text" className="form-control" defaultValue="Author" name="Author" placeholder="Author" />                  
                </div>
                <div className="col-lg-6 mb-3">                  
                    <label htmlFor="email" className="form-label"> Email <span className="required">*</span></label>
                    <input type="text" className="form-control" defaultValue="Email" placeholder="Email" name="Email" />                  
                </div>
                <div className="col-lg-12 mb-3">                  
                    <label htmlFor="comment" className="form-label">Comment</label>
                    <textarea rows={4} className="form-control" name="comment" placeholder="Comment" defaultValue={""} />                  
                </div>
                <div className="col-lg-12">                 
                  <input type="submit" value="Post Comment" className="submit btn btn-primary" name="submit" />                  
                </div>
              </div>
            </form>
          </div>
        
      </Modal>
    </>
  );
};

export default PostDetails;
