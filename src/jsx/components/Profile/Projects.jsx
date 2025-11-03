import { Fragment } from "react";
import PageTitle from "../../layouts/PageTitle";
import ProfileOverviewCard from "./ProfileOverviewCard";
import { IMAGES } from "../../constant/theme";
import { Link } from "react-router-dom";

const projectCardList = [
    {id:'1', logo: IMAGES.Figma, title:'Figma Design', progress:'60%', status:'In Progress', statuscolor:'primary'},
    {id:'2', logo: IMAGES.Slack, title:'Github Repository', progress:'69%', status:'Pending', statuscolor:'danger'},
    {id:'3', logo: IMAGES.Html, title:'Music App', progress:'75%', status:'Complete', statuscolor:'success'},
    {id:'4', logo: IMAGES.GitHub, title:'Banking System', progress:'92%', status:'Testing', statuscolor:'warning'},
    {id:'5', logo: IMAGES.Spotify, title:'Cloud Store', progress:'68%', status:'Pending', statuscolor:'danger'},
    {id:'6', logo: IMAGES.Twitch, title:'React Design', progress:'68%', status:'Complete', statuscolor:'success'},
    {id:'7', logo: IMAGES.Dropbox, title:'eCommerce Theme', progress:'86%', status:'Testing', statuscolor:'warning'},
    {id:'8', logo: IMAGES.Amazon, title:'Music App', progress:'65%', status:'Complete', statuscolor:'success'},
];

function Projects (){
    return(
        <Fragment>
            <PageTitle activeMenu={"Pojects"} motherMenu={"Dashboard"} />
            <div className="container-fluid">
                <div className="card">
                    <ProfileOverviewCard activePage="projects" />   
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="mb-0">My Projects</h5>
                                <div className="d-flex align-items-center">
                                    <Link to={"#"} className="btn btn-primary btn-sm ms-2">+ New Project</Link>
                                </div>
                            </div>
                        </div>
                        {projectCardList.map((elem, ind)=>(                        
                            <div className="col-xxl-3 col-xl-4 col-sm-6" key={ind}>
                                <div className="card">
                                    <div className="card-body">
                                        <div className="clearfix d-flex">
                                            <div className="avatar avatar-sm rounded me-3 p-2">
                                                <img src={elem.logo} className="m-0" alt="logo"/>
                                            </div>
                                            <div className="clearfix">
                                                <h6 className="mb-0 fw-semibold">{elem.title}</h6>
                                                <span className="small">There are many variations</span>	
                                            </div>	
                                        </div>
                                        <p className="my-3">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                                        <div className="clearfix">
                                            <p className="mb-1 fw-medium">Team</p>
                                            <div className="avatar-list avatar-list-stacked">
                                                <img src={IMAGES.smallavatar4} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="avat4"/>{" "}
                                                <img src={IMAGES.smallavatar5} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="avat5"/>{" "}
                                                <img src={IMAGES.smallavatar6} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="avat6"/>{" "}
                                                <img src={IMAGES.smallavatar7} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="avat7"/>
                                            </div>
                                        </div>
                                        <div className="mt-3">
                                            <div className="d-flex justify-content-between">
                                                <span>Project Complete</span>
                                                <span>{elem.progress}</span>
                                            </div>
                                            <div className="progress mt-2">
                                                {elem.id / 2 === 1 ?  
                                                    <div className="progress-bar bg-purple" style={{width:elem.progress, borderRadius:"4px"}} ></div>
                                                    :
                                                    <div className="progress-bar bg-danger" style={{width:elem.progress, borderRadius:"4px"}} ></div>
                                                }
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-footer d-flex justify-content-between flex-wrap">
                                        <p className="mb-0 fw-medium">Due <span className={`text-${elem.statuscolor}`}>: 2025-07-02</span></p>                                       
                                        <span className={`badge badge-sm light badge-${elem.statuscolor}`}>{elem.status}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
export default Projects;