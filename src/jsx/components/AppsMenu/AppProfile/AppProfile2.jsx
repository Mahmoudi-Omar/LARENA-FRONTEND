import { Fragment, useReducer } from 'react';
import {Link} from 'react-router-dom';
import { Collapse, Dropdown } from 'react-bootstrap';
import LightGallery from 'lightgallery/react';
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';

import PageTitle from '../../../layouts/PageTitle';
import { IMAGES } from '../../../constant/theme';

// const aboutme = [
// 	{title:'Software Engineer at W3itexperts', icon:'fa-solid fa-briefcase', subtitle:'Oct 2021 - Present'},
// 	{title:'Techno India NJR Institute', icon:'fa-solid fa-book', subtitle:'Nov-2019 at University Usa'},
// 	{title:'Lived In Usa', icon:'fa-solid fa-location-dot', subtitle:'Oct 2019 - Present'},
// 	{title:'Blood Group', icon:'fa-solid fa-layer-group', subtitle:'A+'},
// ];
const followers = [
	{title: 'Liam Antony', subtitle:'Web Doveloper', image: IMAGES.smallavatar1},
	{title: 'Ricky Noah', subtitle:'Php Doveloper', image:IMAGES.smallavatar2},
	{title: 'Oliver Elijah', subtitle:'Ux Designer', image:IMAGES.smallavatar3},
	{title: 'James William', subtitle:'Web Designer', image:IMAGES.smallavatar4},
	{title: 'Benjamin Lucas', subtitle:'App Doveloper', image:IMAGES.smallavatar1},
];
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
const friends = [
	{image: IMAGES.smallavatar6},
	{image: IMAGES.smallavatar2},
	{image: IMAGES.smallavatar3},
	{image: IMAGES.smallavatar7},
	{image: IMAGES.smallavatar1},
	{image: IMAGES.smallavatar4},
	{image: IMAGES.smallavatar8},
	{image: IMAGES.smallavatar9},
	{image: IMAGES.smallavatar5},
	{image: IMAGES.smallavatar2},
	{image: IMAGES.smallavatar3},
	{image: IMAGES.smallavatar4},
	{image: IMAGES.smallavatar7},
	{image: IMAGES.smallavatar1},
];

const productBlog = [
	{bigimg : IMAGES.Post1, halfimage1: IMAGES.Post11, halfimage2: IMAGES.Post12},
	{bigimg : IMAGES.Post2, halfimage1: IMAGES.Post12, halfimage2: IMAGES.Post13},
];

function HeaderBlog(){
	return(
		<div className="card-header border-0">
			<div className="d-flex gap-2">
				<img src={IMAGES.smallavatar5} className="avatar avatar-sm rounded-circle" alt="" />
				<div className="clearfix">
					<h5 className="mb-0"><Link to={"#"}>Amelia Rose</Link></h5>
					<span className="small d-block">8 Hours ago</span>	
				</div>	
			</div>
			<Dropdown className="ms-auto">
				<Dropdown.Toggle as="div" className="i-false btn btn-sm btn-square btn-primary light" data-bs-toggle="dropdown">
					<i className="fa-solid fa-ellipsis" />
				</Dropdown.Toggle>
				<Dropdown.Menu className="dropdown-menu-end" align="end">
					<Dropdown.Item>Option 1</Dropdown.Item>
					<Dropdown.Item>Option 2</Dropdown.Item>
					<Dropdown.Item>Option 3</Dropdown.Item>
				</Dropdown.Menu>
			</Dropdown>
		</div>
	)
}

function  PostComment(){
	return(
		<div className="d-flex mt-3 gap-3">
			<Link to={"#"} className="text-body"><i className="fa-regular fa-heart me-2"/>Like</Link>
			<Link to={"#"} className="text-body"><i className="fa-regular fa-message me-2"/>Comment</Link>
			<Link to={"#"} className="text-body"><i className="fa-solid fa-share me-2"/>Share</Link>			
		</div>
	)
}

const initialState = true;
const reducer = (state, action) => {
  switch (action.type) {
    case 'aboutMeOpen':
      return { ...state, aboutMe: !state.aboutMe };  
    case 'followOpen':
      return { ...state, followers: !state.followers };  
    case 'followingOpen':
      return { ...state, following: !state.following };  
    case 'interestOpen':
      return { ...state, interest: !state.interest };  
    case 'latestNewsOpen':
      return { ...state,  latestNews: !state.latestNews };  
    case 'friendsOpen':
      return { ...state, friends: !state.friends };  
    default:
      return state
  }
}

const AppProfile2 = () => {	 	
	const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <>
            <PageTitle activeMenu="App Profile 2" motherMenu={'Dashboard'} />   
            <div className="container-fluid">               
                <div className="row">
                    <div className="col-lg-12">
                        <div className="card-profile card card-body p-0" style={{backgroundImage: `url("${IMAGES.Profile12}")`}}>
							<div className="row">
								<div className="col-12 col-md-7 col-xl-4 col-xxl-4">
									<div className="bg-body rounded p-4 m-3 text-center">
										<div className="text-center mb-3">
											<div className="avatar avatar-xl avatar-preview rounded-circle">
												<img className="imagePreview w-100 h-100" src={IMAGES.middleavatar5} alt="Avatar" />
												<input type="file" className="imageUpload d-none" accept=".png, .jpg, .jpeg" />
												<Link to={"#"} className="btn btn-square btn-primary btn-sm position-absolute bottom-0 end-0 shadow-sm upload-trigger rounded-circle border-2 border-white">
													<i className="fa fa-camera"/>
												</Link>
											</div>
											<div className="clearfix mt-3">
												<h4 className="mb-0"><Link to={"#"}>Amelia Rose</Link></h4>
												<span>Web Designer</span>
											</div>
										</div>
										<div className="d-flex justify-content-center gap-2">
											<Link to={"#"} className="btn btn-square btn-primary light btn-sm"><i className="fa-brands fa-facebook-f" /></Link>
											<Link to={"#"} className="btn btn-square btn-primary light btn-sm"><i className="fa-brands fa-skype" /></Link>
											<Link to={"#"} className="btn btn-square btn-primary light btn-sm"><i className="fa-brands fa-linkedin-in" /></Link>
											<Link to={"#"} className="btn btn-square btn-primary light btn-sm"><i className="fa-brands fa-instagram" /></Link>
											<Link to={"#"} className="btn btn-square btn-primary light btn-sm"><i className="fa fa-rss" /></Link>
										</div>
										<div className="d-flex justify-content-center mt-4 gap-2 justify-content-between">
											<div className="bg-primary-subtle text-body px-3 py-2 rounded w-100">
												<div className="fw-semibold text-primary">325</div>
												<small>Follower</small>
											</div>
											<div className="bg-primary-subtle text-body px-3 py-2 rounded w-100">
												<div className="fw-semibold text-primary">450</div>
												<small>Following</small>
											</div>
											<div className="bg-primary-subtle text-body  px-3 py-2 rounded w-100">
												<div className="fw-semibold text-primary">500</div>
												<small>Likes</small>
											</div>
										</div>
									</div>
								</div>
							</div>
								
                        </div>
                    </div>
                    <div className="col-xl-4 col-xxl-4">
						<div className="row">
							<div className="col-xl-12">
								<div className="card card-collapse">
									<div className="card-header">
										<h4 className="card-title">About Me</h4>
										<Link to={"#"} className={`collapse-indicator ${state.aboutMe ? "" : "collapsed"}`}
											onClick={() => dispatch({ type: 'aboutMeOpen' })}
										>
											<i className="fa fa-angle-down"/>
										</Link>
									</div>
									<Collapse in={!state.aboutMe}>										
										<div className="card-body">
											<div className="d-flex gap-3 align-items-center mb-2">
												<div className="avatar avatar-xs avatar-primary">
													<i className="fa-solid fa-briefcase"></i>
												</div>
												<div className="clearfix">
													<p className="m-0 fw-medium text-secondary">Software Engineer at W3itexperts</p>
													<span className="small d-block">Oct 2021 - Present</span>
												</div>
											</div>
											<div className="d-flex gap-3 align-items-center mb-2">
												<div className="avatar avatar-xs avatar-primary">
													<i className="fa-solid fa-book"></i>
												</div>
												<div className="clearfix">
													<p className="m-0 fw-medium text-secondary">Techno India NJR Institute</p>
													<span className="small d-block">Nov-2019 at University Usa</span>
												</div>
											</div>
											<div className="d-flex gap-3 align-items-center mb-2">
												<div className="avatar avatar-xs avatar-primary">
													<i className="fa-solid fa-location-dot"></i>
												</div>
												<div className="clearfix">
													<p className="m-0 fw-medium text-secondary">Lived In Usa</p>
													<span className="small d-block">Oct 2019 - Present</span>
												</div>
											</div>
											<div className="d-flex gap-2 mt-4">
												<Link to={"#"} className="btn w-100 btn-facebook">
													<i className="fa-brands fa-facebook-f"></i>Facebook
												</Link>
												<Link to={"#"} className="btn w-100 btn-whatsapp">
													<i className="fa-brands fa-whatsapp"></i>WhatsApp
												</Link>
											</div>
										</div>										
									</Collapse>
								</div>
							</div>
							<div className='col-xl-12'>								
								<div className="card card-collapse">
									<div className="card-header">
										<h4 className="card-title">Followers</h4>
										<Link to={"#"} className={`collapse-indicator ${state.followers ? "" : "collapsed"}`}
											onClick={() => dispatch({ type: 'followOpen' })}
										>
											<i className="fa fa-angle-down"></i>
										</Link>
									</div>
									<Collapse in={!state.followers}>
										<div className="card-body">
											{followers.map((item, index)=>(
												<div className="mb-3 d-flex align-items-center" key={index}>
													<img src={item.image} className="avatar avatar-sm rounded-circle" alt="" />
													<div className="ms-2">
														<h6 className="m-0"><Link to={"#"}>{item.title}</Link></h6>
														<span className="small">{item.subtitle}</span>	
													</div>	
												</div>
											))}											
										</div>
									</Collapse>
								</div>
							</div>
							<div className='col-xl-12'>								
								<div className="card card-collapse">
									<div className="card-header">
										<h4 className="card-title">Following</h4>
										<Link to={"#"} className={`collapse-indicator ${state.following ? "" : "collapsed"}`}
											onClick={() => dispatch({ type: 'followingOpen' })}
										>
											<i className="fa fa-angle-down" />
										</Link>
									</div>
									<Collapse in={!state.following}>
										<div className="card-body">
											{followers.map((item, index)=>(
												<div className="mb-3 d-flex align-items-center" key={index}>
													<img src={item.image} className="avatar avatar-sm rounded-circle" alt="" />
													<div className="ms-2">
														<h6 className="m-0"><Link to={"#"}>{item.title}</Link></h6>
														<span className="small">{item.subtitle}</span>	
													</div>	
												</div>
											))}											
										</div>
									</Collapse>
								</div>
							</div>
							<div className='col-xl-12'>								
								<div className="card card-collapse">
									<div className="card-header">
										<h4 className="card-title">Interest</h4>
										<Link to={"#"} className={`collapse-indicator ${state.interest ? "" : "collapsed"}`}
											onClick={() => dispatch({ type: 'interestOpen' })}
										>
											<i className="fa fa-angle-down" />
										</Link>
									</div>
									<Collapse in={!state.interest}>
										<div className="card-body">											
											<LightGallery															
												speed={500}
												plugins={[lgThumbnail, lgZoom]}
												elementClassNames="row g-1"
											>
												{galleryBlog.map((item,index)=>(
													<div data-src={item.image} className="col-4 cursor-pointer" key={index}>
														<img src={item.image} alt="" className="img-fluid rounded" />
													</div>
												))}
											</LightGallery>												
											
										</div>
									</Collapse>
								</div>
							</div>
							<div className="col-xl-12">								
								<div className="card card-collapse">
									<div className="card-header">
										<h4 className="card-title">Our Latest News</h4>
										<Link to={"#"} className={`collapse-indicator ${state.latestNews ? "" : "collapsed"}`}
											onClick={() => dispatch({ type: 'latestNewsOpen' })}
										>
											<i className="fa fa-angle-down" />
										</Link>
									</div>
									<Collapse in={!state.latestNews}>
										<div className="card-body">
											{mediaBlog.map((item, i)=>(
												<div className="d-flex py-2 align-items-center" key={i}>
													<img src={item.image} alt="newa" className="avatar avatar-lg rounded" />
													<div className="ms-3">
														<h6 className="mb-1"><Link to="#">{item.title}</Link></h6>
														<p className="mb-0">I shared this on my fb wall a few months back, and I thought.</p>
													</div>
												</div>
											))}											
										</div>
									</Collapse>
								</div>
							</div>
							<div className="col-xl-12">								
								<div className="card card-collapse">
									<div className="card-header">
										<h4 className="card-title">Friends</h4>
										<Link to={"#"} className={`collapse-indicator ${state.friends ? "" : "collapsed"}`}
											onClick={() => dispatch({ type: 'friendsOpen' })}
										>
											<i className="fa fa-angle-down" />
										</Link>
									</div>
									<Collapse in={!state.friends}>
										<div className="card-body">
											<div className="d-flex flex-wrap gap-1">
												{friends.map((item, ind)=>(
													<img src={item.image} className="avatar avatar-sm" alt="" key={ind}/>
												))}												
											</div>
										</div>
									</Collapse>
								</div>
							</div>
						</div>
					</div>
					<div className="col-xl-8 col-xxl-8">
						<div className="row">
							{productBlog.map((item, ind)=>(
								<Fragment key={ind}>
									<div className="col-xl-12" >
										<div className="card">
											<HeaderBlog />
											<div className="card-body pt-0">
												<div className="mb-3 rounded overflow-hidden">
													<img src={item.bigimg} alt="" className="w-100"/>	
												</div>
												<div className="d-flex align-items-center gap-2">													
													<div className="avatar-list avatar-list-stacked">
														<img src={IMAGES.smallavatar1} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="" />
														<img src={IMAGES.smallavatar7} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="" />
														<img src={IMAGES.smallavatar7} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="" />
													</div>												
													<small>+3 people see this post</small>
												</div>
												<div className="mt-3">
													<p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
													Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
													when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
												</div>
												<PostComment />
											</div>
										</div>
									</div>
									<div className="col-xl-12">
										<div className="card">
											<HeaderBlog />
											<div className="card-body pt-0">
												<div className="row g-2 mb-3">
													<div className="col-6">
														<div className="rounded overflow-hidden">
															<img src={item.halfimage1} className="w-100" alt="" />	
														</div>	
													</div>
													<div className="col-6">
														<div className="rounded overflow-hidden">
															<img src={item.halfimage2} className="w-100" alt="" />	
														</div>	
													</div>
												</div>
												<div className="d-flex align-items-center gap-2">													
													<div className="avatar-list avatar-list-stacked">
														<img src={IMAGES.smallavatar1} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="" />{" "}
														<img src={IMAGES.smallavatar7} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="" />{" "}
														<img src={IMAGES.smallavatar6} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="" />
													</div>													
													<small>+3 people see this post</small>
												</div>
												<div className="mt-3">
													<span>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
													Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
													when an unknown printer took a galley of type and scrambled it to make a type specimen book.</span>
												</div>
												<PostComment />
											</div>
										</div>
									</div>
								</Fragment>
							))}							
								
						</div>
						
					</div>
                </div>
				
						

            </div>
        </>
    );
};


export default AppProfile2;