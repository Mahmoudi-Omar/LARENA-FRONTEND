import { Link, useNavigate } from 'react-router-dom';
import { IMAGES } from '../../constant/theme';
import PageTitle from '../../layouts/PageTitle';

const cardBlog = [
    { title: 'Education', image: IMAGES.Books },
    { title: 'News', image: IMAGES.News },
    { title: 'Ranking', image: IMAGES.Heart },
    { title: 'File Manager', image: IMAGES.File },
];

const postDetial = [
    { image: IMAGES.middleavatar1, image2: IMAGES.smallavatar1, theme: 'secondary', maintitle: 'Designer', subtitle: 'Good programmers write code that humans can understand.', name: 'Liam Risher', date: 'May 05' },
    { image: IMAGES.middleavatar2, image2: IMAGES.smallavatar2, theme: 'primary', maintitle: 'Software', subtitle: "Rogramming isn't about what you know; it's about what you can figure out.", name: 'Ethan Cole', date: 'April 05' },
    { image: IMAGES.middleavatar3, image2: IMAGES.smallavatar3, theme: 'warning', maintitle: 'Markting', subtitle: "Debugging is like being a detective in a crime movie where you're also the murderer.", name: 'Henry Mason', date: 'May 10' },
    { image: IMAGES.middleavatar4, image2: IMAGES.smallavatar7, theme: 'success', maintitle: 'Software', subtitle: 'The best way to predict the future is to invent it.', name: 'Lucas Bennett ', date: 'June 12' },
];
const usersDetial = [
    { image1: IMAGES.Blogs1, image2: IMAGES.smallavatar1, theme: 'warning', maintitle: 'SEO Tools', name: 'Marry', date: 'May 05' },
    { image1: IMAGES.Blogs2, image2: IMAGES.smallavatar2, theme: 'primary', maintitle: 'Software', name: 'Jarry', date: 'April 05' },
    { image1: IMAGES.Blogs3, image2: IMAGES.smallavatar5, theme: 'secondary', maintitle: 'Markting', name: 'Honey', date: 'May 10' },
    { image1: IMAGES.Blogs4, image2: IMAGES.smallavatar1, theme: 'info', maintitle: 'Software', name: 'Harry ', date: 'June 12' },
];
const seoToolsData = [
    { image1: IMAGES.Blogs5, image2: IMAGES.smallavatar1, theme: 'secondary', title: "Debugging is like being a detective movie where you're also the murderer.", name: 'Marry', date: 'May 05' },
    { image1: IMAGES.Blogs6, image2: IMAGES.smallavatar2, theme: 'info', title: "There are many variations of passages of Lorem Ipsum available.", name: 'Jarry', date: 'April 05' },
    { image1: IMAGES.Blogs3, image2: IMAGES.smallavatar1, theme: 'primary', title: "Debugging is like being a detective movie where you're also the murderer.", name: 'Honey', date: 'May 10' },
    { image1: IMAGES.Blogs4, image2: IMAGES.smallavatar1, theme: 'warning', title: "Contrary to popular belief, Lorem Ipsum is not simply random text.", name: 'Harry ', date: 'June 12' },
];

const thirdPostBlog = [
    { image1: IMAGES.Blogs3, image2: IMAGES.smallavatar1, title: 'Debugging is like being' },
    { image1: IMAGES.Blogs1, image2: IMAGES.smallavatar2, title: 'Debugging is like being' },
    { image1: IMAGES.Blogs2, image2: IMAGES.smallavatar3, title: "It is a long established fact that a reader wiil" },
];

const commentsblog = [
    { image: IMAGES.smallavatar5, title: 'James Marry', subtitle: 'This is Nice!!' },
    { image: IMAGES.smallavatar2, title: 'Robert Patricia', subtitle: 'This is Superb!!' },
    { image: IMAGES.smallavatar1, title: 'John Jennifer', subtitle: 'This is Coments!!' },
];

const Blog = () => {
    const nav = useNavigate();
    const submitHandle = (e) => {
        e.preventDefault(e);
        nav("#");
    }
    return (
        <>
            <PageTitle motherMenu={"Dashboard"} activeMenu={"Blog"} />
            <div className="container">
                <div className="row">
                    {cardBlog.map((item, index) => (
                        <div className="col-lg-3 col-6" key={index}>
                            <div className="card text-center">
                                <div className="card-body">
                                    <img src={item.image} alt="" className='avatar mb-2 rounded-0' />
                                    <h5 className="mb-0"><Link to={"#"}>{item.title}</Link></h5>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div className="col-xl-12">
                        <div className="card">
                            <div className="card-header border-0 pb-0">
                                <h4 className="card-title">Feature Post</h4>
                                <Link to={"#"} className="btn btn-primary light btn-sm">More Blogs</Link>
                            </div>
                            <div className="card-body">
                                <div className="row g-4">
                                    <div className="col-xl-6 col-lg-6 col-md-12">
                                        <div className="card card-cover overflow-hidden position-relative mb-0 h-100">
                                            <img src={IMAGES.Professional} alt="" className="h-100 w-100 object-fit-cover" />
                                            <div className="d-flex flex-column p-3 p-sm-4 text-white position-absolute bottom-0 start-0">
                                                <h2 className='text-white mb-3 fw-semibold'>This quote highlights the importance of writing clear.</h2>
                                                <div className="gap-2 d-flex align-items-center">
                                                    <img src={IMAGES.smallavatar2} className="rounded-circle" alt="" width="20" />
                                                    {" "}<small><Link to={"#"}>Elijah James </Link> in May 05, 2025</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-6 col-lg-6 col-md-12">
                                        {postDetial.map((item, index) => (
                                            <div className="d-flex align-items-center mb-3" key={index}>
                                                <img src={item.image} className="avatar avatar-lg rounded-circle me-3" alt="" />
                                                <div className="clearfix">
                                                    <span className={`badge rounded-pill badge-xs mb-1 text-bg-${item.theme}`}>{item.maintitle}</span>
                                                    <h4 className="h6 mb-1"><Link to={"#"}>{item.subtitle}</Link></h4>
                                                    <div className='gap-2 d-flex align-items-center mb-2'>
                                                        <img src={item.image2} className="rounded-circle" alt="" width="20" />{" "}
                                                        <small className="text-body-secondary"><Link to={"#"}>{item.name}</Link> in {item.date}, 2025</small>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-9">
                        <div className="row">
                            <div className="col-xl-12">
                                <div className="card h-auto">
                                    <div className="card-header border-0 pb-0">
                                        <h4 className="card-title">Active users</h4>
                                        <Link to={"#"} className="btn btn-primary light btn-sm">More Blogs</Link>
                                    </div>
                                    <div className="card-body">
                                        <div className="card h-auto card-cover overflow-hidden position-relative">
                                            <img src={IMAGES.Blogs3} alt="" />
                                            <div className="d-flex flex-column p-3 p-sm-4 text-white position-absolute bottom-0 start-0">
                                                <h2 className="text-white mb-3 fw-semibold">This quote highlights the importance of writing clear.</h2>
                                                <div className="gap-2 d-flex align-items-center">
                                                    <img src={IMAGES.smallavatar2} className="rounded-circle" alt="" />
                                                    <small><Link to={"#"}>Sophia Jane</Link> in June 05, 2025</small>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="row mt-4">
                                            {usersDetial.map((item, ind) => (
                                                <div className="col-sm-6" key={ind}>
                                                    <div className="row g-3 mb-3 align-items-center">
                                                        <div className="col-lg-5">
                                                            <img src={item.image1} alt="" className="rounded" />
                                                        </div>
                                                        <div className="col-lg-7">
                                                            <span className={`badge rounded-pill badge-sm mb-1 text-bg-${item.theme}`}>{item.maintitle}</span>
                                                            <h6><Link to={"#"}>Debugging is like being a detective movie.</Link></h6>
                                                            <div className="gap-2 d-flex align-items-center mb-2">
                                                                <img src={item.image2} className="rounded-circle" alt="" width="20" />
                                                                <small className="text-body-secondary"><Link to={"#"}>{item.name}</Link> in {item.date}, 2025</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-12">
                                <div className="card">
                                    <div className="card-header border-0 pb-0">
                                        <h4 className="card-title">Most Popular</h4>
                                    </div>
                                    <div className="card-body">
                                        {seoToolsData.map((item, ind) => (
                                            <div className="row g-3 mb-3 align-items-center" key={ind}>
                                                <div className="col-md-5 col-lg-4">
                                                    <img src={item.image1} alt="" className="rounded" />
                                                </div>
                                                <div className="col-md-7 col-lg-8">
                                                    <span className={`badge rounded-pill badge-sm mb-1 text-bg-${item.theme}`}>SEO Tools</span>
                                                    <h4><Link to={"#"}>{item.title}</Link></h4>
                                                    <div className="gap-2 d-flex align-items-center mb-2">
                                                        <img src={item.image2} className="rounded-circle" alt="" width="20" />
                                                        <small className="text-body-secondary"><Link to={"#"}>{item.name}</Link> in {item.date}, 2025</small>
                                                    </div>
                                                    <p className="mb-0">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum the industry's standard dummy.</p>
                                                </div>
                                            </div>
                                        ))}
                                        
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className="col-xl-3">                       
                        <div className="mb-3">
							<h4>Popular Posts</h4>
							<ul className="list-unstyled">
                                {thirdPostBlog.map((data, ind) => (
                                    <li key={ind}>
                                        <Link to={"#"} className="d-flex gap-3 align-items-center py-3 link-body-emphasis border-top">
                                            <img src={data.image1} alt="" className="rounded avatar avatar-lg" />
                                            <div className="col-lg-8">
                                                <h6 className="mb-1">Boost Your Frontend Skills Fast</h6>
                                                <div className="gap-2 d-flex align-items-center">
                                                    <img src={data.image2} className="rounded-circle" alt="" width="20" />
                                                    <small className="text-body-secondary">January 15, 2024</small>
                                                </div>
                                            </div>
                                        </Link>
								    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="mb-3">
							<h4>Social Media</h4>
							<div className="pt-3 mb-3 border-top d-flex flex-wrap gap-2">
								<Link to="https://www.facebook.com/dexignzone" className="btn btn-square btn-sm btn-facebook"><i className="fa-brands fa-facebook-f"></i></Link>
								<Link to="https://www.whatsapp.com/" className="btn btn-square btn-sm btn-whatsapp"><i className="fa-brands fa-whatsapp"></i></Link>
								<Link to="https://www.linkedin.com/in/dexignzone" className="btn btn-square btn-sm btn-linkedin"><i className="fa-brands fa-linkedin-in"></i></Link>
								<Link to="#" className="btn btn-square btn-sm btn-twitter"><i className="fa-brands fa-x-twitter"></i></Link>
								<Link to="#" className="btn btn-square btn-sm btn-flickr"><i className="fa-brands fa-flickr"></i></Link>
							</div>
						</div> 
                        <div className="mb-3">
							<div className="card h-auto mt-5">
								<div className="card-body px-3 pb-3 pt-4">
									<div className="rounded-circle avatar avatar-xs bg-primary border-0 position-absolute top-0 start-50 translate-middle">
										<i className="fa-solid fa-bell text-white"></i>
									</div>
									<div className="text-center">
										<div className="mb-2">
											<h6 className="mb-1">Follow by Email</h6>
											<small className="d-block">Get Notified About Next Update Direct to Your inbox</small>
										</div>
										<form onClick={(e) => submitHandle(e)}>
											<div className="mb-0">
												<input type="email" className="form-control form-control-sm" placeholder="Enter Email" />
												<Link to={"#"} className="btn btn-primary btn-sm mt-2 w-100">Subscribe</Link>
											</div>
											<div className="form-text text-danger">*We promise that we don't spam !</div>
										</form>	
									</div>	
								</div>
							</div>
						</div>


                        <div className="mb-3">
							<h4>Recent Posts</h4>
							<ul className="list-unstyled">
                                {thirdPostBlog.map((item, ind) => (
                                    <li key={ind}>
                                        <Link className="d-flex gap-3 align-items-center py-3 link-body-emphasis border-top" to={"#"}>
                                            <img src={item.image1} alt="" className="rounded avatar avatar-lg" />
                                            <div className="col-lg-8">
                                                <h6 className="mb-0">{item.title}</h6>
                                                <small className="text-body-secondary">June 15, 2025</small>
                                            </div>
                                        </Link>
                                    </li>
                                ))}								
							</ul>
						</div>        

                        <div className="mb-3">
							<h4>Comments</h4>
							<ul className="list-unstyled">
                                {commentsblog.map((item, ind) => (
                                    <li key={ind}>
                                        <Link className="d-flex gap-2 align-items-center py-2 border-top" to={"#"}>
                                            <img src={item.image} alt="" className="rounded-circle avatar avatar-sm" />
                                            <div className="col-lg-8">
                                                <h6 className="mb-0">{item.title}</h6>
                                                <small className="text-body-secondary">{item.subtitle}</small>
                                            </div>
                                        </Link>
                                    </li>
                                ))}								
							</ul>
						</div>                       
                    </div>
                </div>
            </div>
        </>
    );
};

export default Blog;