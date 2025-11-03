import { Fragment, useState } from "react";
import PageTitle from "../../layouts/PageTitle";
import ProfileOverviewCard from "./ProfileOverviewCard";
import { IMAGES } from "../../constant/theme";
import CardOne from "./OverviewCard/CardOne";
import CardGalleryOne from "./OverviewCard/CardGalleryOne";
import CardGalleryTwo from "./OverviewCard/CardGalleryTwo";
import ParagraphCard from "./OverviewCard/ParagraphCard";
import BgParaCard from "./OverviewCard/BgParaCard";
import ImageCard from "./OverviewCard/ImageCard";
import VideoCard from "./OverviewCard/VideoCard";
import BigImageCard from "./OverviewCard/BigImageCard";
import YoutubeCard from "./OverviewCard/YoutubeCard";
import CommentCard from "./OverviewCard/CommentCard";
import Contributions from "./Profile/Contributions";
import ActivityBlog from "./Profile/ActivityBlog";
import SellingCategories from "./Profile/SellingCategories";
import DraggableBlog from "./Profile/DragabbleBlog";
import { Dropdown } from "react-bootstrap";
import ProjectStatusChart from "./Profile/ProjectStatusChart";
import { Link } from "react-router-dom";

function Overview(){
    const [control, setControl] = useState('Today');
    return(
        <Fragment>
            <PageTitle activeMenu={"Overview"} motherMenu={"Dashboadr"} />
            <div className="container-fluid">
                <div className="card">
                    <ProfileOverviewCard activePage="overview" />                
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        <div className="col-xxl-5 col-xl-6">
                            <div className="row">                            
                                <div className="col-lg-12">
                                    <CardOne Title="Amelia Rose" Image = {IMAGES.smallavatar1}/>
                                </div>                            
                                <div className="col-lg-12">
                                    <CardGalleryOne />
                                </div>                            
                                <div className="col-lg-12">
                                    <CardGalleryTwo />
                                </div>                            
                                <div className="col-lg-12">
                                    <ParagraphCard/>
                                </div>                            
                                <div className="col-lg-12">
                                    <BgParaCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <ImageCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <VideoCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <BigImageCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <YoutubeCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <CommentCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <CardOne Title="Amelia Rose" Image={IMAGES.smallavatar3} />
                                </div>                            
                                <div className="col-lg-12">
                                    <button type="button" className="btn btn-primary w-100 mb-4">More Feeds</button>
                                </div>
                            </div> 
                        </div>
                        <div className="col-xxl-7 col-xl-6">
                            <div className="row sticky-top z-0">                                
                                <div className="col-xxl-6 col-xl-12 col-md-6">
                                    <Contributions />
                                </div>
                                
                                <div className="col-xxl-6 col-xl-12 col-md-6">
                                    <ActivityBlog />
                                </div>
                                
                                <div className="col-xxl-12 col-xl-12 col-md-12">
                                    <SellingCategories/> 
                                </div>
                                
                                <div className="col-xxl-7 col-xl-12 col-md-6">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4 className="card-title">My To Do Items</h4>
                                            <div className="clearfix">
                                                <Link to={"#"} className="text-primary me-2">View All</Link>
                                                <Link to={"#"} className="text-black"> + Add To Do</Link>
                                            </div>
                                        </div>
                                        <div className="card-body px-0 pt-0">                                            
                                            <div className="list-group list-group-flush ic-draggable dropzoneContainer ic-scroll height440">
                                                <DraggableBlog />
                                            </div>
                                            
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="col-xxl-5 col-xl-12 col-md-6">
                                    <div className="card">
                                        <div className="card-header pb-0 border-0 align-items-center">
                                            <div>
                                                <h4 className="card-title">Projects Status</h4>                                        
                                            </div>
                                            <div>
                                                <Dropdown>
                                                    <Dropdown.Toggle as="button" className="btn btn-sm btn-primary border tp-btn-light d-flex align-items-center i-false">
                                                        {control}
                                                        <i className="fas fa-angle-down text-primary ms-1" />
                                                    </Dropdown.Toggle>
                                                    <Dropdown.Menu className="mt-1" align="end" size="sm">
                                                        <Dropdown.Item className="text-primary" onClick={() => setControl("Today")}>
                                                            Today
                                                        </Dropdown.Item>
                                                        <Dropdown.Item  onClick={() => setControl("Week")}>
                                                            Week
                                                        </Dropdown.Item>
                                                        <Dropdown.Item  onClick={() => setControl("Month")}>
                                                            Month
                                                        </Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </div>
                                        <div className="card-body">
                                            <div id="chartProjectChart" className="d-flex justify-content-center">
                                                <ProjectStatusChart/>
                                            </div>
                                            <div className="clearfix mt-3">
                                                <div className="d-flex justify-content-between mb-3">
                                                    <div className="text-black">
                                                        <i className="fa-solid fa-square text-primary me-1"/> Completed Projects
                                                    </div>
                                                    <span>40 </span>
                                                </div>
                                                <div className="d-flex justify-content-between mb-3">
                                                    <div className="text-black">
                                                        <i className="fa-solid fa-square text-success me-1"/> Progress Projects
                                                    </div>
                                                    <span>20 </span>
                                                </div>
                                                <div className="d-flex justify-content-between mb-3">
                                                    <div className="text-black">
                                                        <i className="fa-solid fa-square text-danger me-1"/> Cancelled Projects
                                                    </div>
                                                    <span>10 </span>
                                                </div>
                                                <div className="d-flex justify-content-between mb-3">
                                                    <div className="text-black">
                                                        <i className="fa-solid fa-square text-warning me-1"/> Pending Projects
                                                    </div>
                                                    <span>30 </span>
                                                </div>
                                            </div>											
                                        </div>
                                    </div>
                                </div>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
} 

export default Overview;