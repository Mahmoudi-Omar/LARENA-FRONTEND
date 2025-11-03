import { Fragment } from "react";
import { IMAGES, SVGICON } from "../../../constant/theme";
import { Link } from "react-router-dom";
import ProfileProgress from "../../Profile/Profile/ProfileProgress";

const ProfilePages = [
    {pagename:'Overview', pageurl:'overview'},
    {pagename:'Settings', pageurl:'settings'},
    {pagename:'Security', pageurl:'security'},
    {pagename:'Activity', pageurl:'activity'},
    {pagename:'Billing', pageurl:'billing'},
    {pagename:'Statements', pageurl:'statements'},
    {pagename:'Referrals', pageurl:'referrals'},
    {pagename:'API Keys', pageurl:'api-keys'},
    {pagename:'Logs', pageurl:'logs'},
];
const earningBlog = [
    { icon: SVGICON.DollerSign, title:'Total Earnings', number:'$1,250'},
    { icon: SVGICON.DoubleUser, title:'New Referrals', number:'125'},
    { icon: SVGICON.DealBox, title:'New Deals', number:'25'},
];

const socialIcon = [
    { name:'fa-brands fa-linkedin-in'},
    { name:'fa-brands fa-instagram'},
    { name:'fa-brands fa-facebook-f'},
    { name:'fa-brands fa-telegram'},
    { name:'fa-brands fa-youtube'},
];

function AccountDefaultCard({activePage}){
    return(
        <Fragment>
            <div className="card-body d-sm-flex">
                <div className="clearfix">
                    <div className="d-inline-block position-relative me-sm-4 me-3 mb-3 mb-lg-0">
                        <img src={IMAGES.largeavatar5} alt="" className="avatar avatar-xxl"/>
                        <span className="fa fa-circle border border-3 border-white text-success position-absolute bottom-0 end-0 rounded-circle"></span>
                    </div>
                </div>
                <div className="clearfix d-xl-flex flex-grow-1">
                    <div className="clearfix pe-xl-5">
                        <h3 className="fw-semibold mb-1">Amelia Rose<img src={IMAGES.BlueTick} alt="Blue Tick" /></h3>
                        <ul className="d-flex flex-wrap align-items-center">
                            <li className="me-3 d-inline-flex align-items-center"><i className="las la-user me-1"/>Web Designer</li>
                            <li className="me-3 d-inline-flex align-items-center"><i className="las la-map-marker me-1"/>420 City Path, AU 123-456</li>
                            <li className="me-3 d-inline-flex align-items-center"><i className="las la-envelope me-1"/>info@gmail.com</li>
                        </ul>
                        <div className="d-md-flex d-none flex-wrap">
                            {earningBlog.map((data, ind)=>(
                                <div className="border outline-dashed rounded p-2 d-flex align-items-center me-3 mt-3" key={ind}>
                                    <div className="avatar avatar-sm avatar-primary">
                                        {data.icon}
                                    </div>
                                    <div className="clearfix ms-2">
                                        <h3 className="mb-0 fw-semibold lh-1">{data.number}</h3>
                                        <span className="small">{data.title}</span>
                                    </div>
                                </div>
                            ))}                               
                        </div>
                    </div>
                    <div className="clearfix mt-3 mt-xl-0 ms-auto d-flex flex-column col-xxl-4">
                        <div className="clearfix mb-3 text-xl-end">
                            <Link to={"#"} className="btn btn-light me-1 me-sm-2 mb-1 btn-active">
                                <span className="active-before">Follow</span>
								<span className="active-after">Following</span>
                            </Link>
                            <Link to={"#"} className="btn btn-primary mb-1">Offer a Deal</Link>
                        </div>
                        <div className="mt-auto d-flex align-items-center justify-content-xl-end">
                            <div className="clearfix me-3">
                                <span className="fw-medium text-black d-block mb-1">Progress</span>
                                <p className="mb-0 d-flex">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5.83334 14.1668L14.1667 5.8335" stroke="var(--bs-success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                        <path d="M5.83334 5.8335H14.1667V14.1668" stroke="var(--bs-success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                    </svg>
                                    <span className="text-success me-1">+3.50%</span>
                                </p>
                            </div>                            
                            <ProfileProgress />                            
                        </div>
                    </div>
                </div>
            </div>
            <div className="card-footer py-0 d-flex flex-wrap justify-content-between align-items-center mx-sm-4 px-0">
                <ul className="nav nav-underline gap-3 nav-scroll nav-scroll-auto-xl px-3 px-sm-0" id="tabMyProfileBottom">
                    {ProfilePages.map((ele, ind)=>(
                        <li className="nav-item ms-1" key={ind}>
                            <Link to={`/account/${ele.pageurl}`}  className={`nav-link py-3 px-1 border-3 ${activePage === ele.pageurl ? 'active':''}`}>{ele.pagename}</Link>
                        </li>
                    ))}                   
                </ul>
                <ul className="d-xl-flex d-none py-2">
                    {socialIcon.map((ele, ind)=>(
                        <li className="px-1" key={ind}>
                            <Link className="btn btn-square btn-light btn-sm" to={"#"}>
                                <i className={ele.name} />
                            </Link>
                        </li>
                    ))}                        
                </ul>
            </div>
        </Fragment>
    )
}
export default AccountDefaultCard;