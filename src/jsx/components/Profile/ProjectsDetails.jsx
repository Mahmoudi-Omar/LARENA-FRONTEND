import { Fragment, useState } from "react";
import ApexCharts from 'apexcharts';
import { Link } from "react-router-dom";
import loadable from "@loadable/component";
import pMinDelay from "p-min-delay";
import { Dropdown } from "react-bootstrap";

import PageTitle from "../../layouts/PageTitle";
import ProfileOverviewCard from "./ProfileOverviewCard";
import ProjectStatusChart from "./Profile/ProjectStatusChart";
import SocialBlogCard from "./Profile/SocailBlogCard";
import NewContributorsCard from "./Profile/NewContributorsCard";
import CustomerTask from "./Profile/CustomerTask";
import LatestFileBlog from "./Profile/LatestFileBlog";
import { IMAGES, SVGICON } from "../../constant/theme";

const OverTimeChart = loadable(() =>
	pMinDelay(import("./Profile/OverTimeChart"), 1000)
);

function ProjectsDetails(){
    const [control, setControl] = useState('2024');

    const handleSeries = (value) => {		
		ApexCharts.exec('assetDistribution', 'toggleSeries', value)
	}
	
    return(
        <Fragment>
            <PageTitle  activeMenu={"Projects Details"} motherMenu={'Dashboard'} />
            <div className="container-fluid">
                <div className="card">
                    <ProfileOverviewCard activePage="projects" />   
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="mb-0">Projects Details</h5>
                        <div className="d-flex align-items-center">
                            <Link to="/profile/projects" className="btn-link ms-2">More Project</Link>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-xxl-4 col-xl-6">
                            <div className="card">
                                <div className="card-header pb-0 border-0">
                                    <div className="clearfix">
                                        <h4 className="card-title mb-0">Tasks Summary</h4>
                                        <small className="d-block">24 Overdue Tasks</small>
                                    </div>
                                    <div className="clearfix">
                                        <Link to={"#"} className="btn btn-sm btn-light">View Tasks</Link>
                                    </div>
                                </div>
                                <div className="card-body pb-0">
                                    <div className="row align-items-center">
                                        <div className="col-sm-6 mb-3">
                                            <div id="chartTasksSummary" className="d-flex justify-content-center">
                                                <ProjectStatusChart />
                                            </div>
                                        </div>
                                        <div className="col-sm-6 mb-3">
                                            <div className="d-flex justify-content-between mb-3">
                                                <div className="text-black">
                                                    <i className="fa-solid fa-square text-primary me-1"></i> Employee
                                                </div>
                                                <span>25</span>
                                            </div>
                                            <div className="d-flex justify-content-between mb-3">
                                                <div className="text-black">
                                                    <i className="fa-solid fa-square text-success me-1"></i> Present
                                                </div>
                                                <span>17</span>
                                            </div>
                                            <div className="d-flex justify-content-between mb-3">
                                                <div className="text-black">
                                                    <i className="fa-solid fa-square text-danger me-1"></i> Absent
                                                </div>
                                                <span>20</span>
                                            </div>
                                            <div className="d-flex justify-content-between">
                                                <div className="text-black">
                                                    <i className="fa-solid fa-square text-warning me-1"></i> Holiday
                                                </div>
                                                <span>38</span>
                                            </div>
                                        </div>
                                    </div>                                    
                                </div>
                                <div className="card-footer border-0 pt-0">
                                    <div className="alert alert-primary outline-dashed border-2 py-3 px-3 mb-0 text-dark">
                                        <strong className="text-primary">Welcome fresh .NET experts</strong> to develop top-tier modular JSP class scripts for seamless B2B solutions!
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-4 col-xl-6">
                            <div className="card" id="user-activity">
                                <div className="card-header pb-0 border-0 align-items-start">
                                    <div className="clearfix">
                                        <h4 className="card-title mb-0">Tasks Over Time</h4>
                                        <div className="clearfix d-flex">
                                            <div className="chart-series me-3" id="seriesIncomplete">
                                                <svg width="8" height="3" viewBox="0 0 8 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <rect width="8" height="3" rx="1.5" fill="var(--bs-danger)"/>
                                                </svg>
                                                <input className="d-none" type="checkbox" id="checkSeriesIncomplete" name="chart-series" 
                                                    value="Incomplete" 
                                                    onClick={() => handleSeries('Incomplete')}
                                                />
                                                <label className="mb-0" htmlFor="checkSeriesIncomplete"> Incomplete</label>												
                                            </div>
                                            <div className="chart-series" id="seriesComple">
                                                <svg width="8" height="3" viewBox="0 0 8 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <rect width="8" height="3" rx="1.5" fill="var(--bs-primary)"/>
                                                </svg>
                                                <input className="d-none" type="checkbox" id="checkSeriesComple" name="chart-series" 
                                                    value="Complete" 
                                                    onClick={() => handleSeries('Complete')}
                                                />
                                                <label className="mb-0" htmlFor="checkSeriesComple"> Comple</label>
                                            </div>
                                        </div>
                                    </div>                               
                                    <Dropdown>
                                        <Dropdown.Toggle as="button" className="btn btn-sm btn-primary border tp-btn-light  d-flex align-items-center i-false" >
                                            {control}
                                            <i className="fas fa-angle-down text-primary ms-1" />
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className="mt-1" align="end">
                                            <Dropdown.Item className="text-primary" onClick={() => setControl("2020")}>2020</Dropdown.Item>
                                            <Dropdown.Item onClick={() => setControl("2021")}>2021</Dropdown.Item>
                                            <Dropdown.Item onClick={() => setControl("2022")}>2022</Dropdown.Item>
                                            <Dropdown.Item onClick={() => setControl("2023")}>2023</Dropdown.Item>
                                            <Dropdown.Item onClick={() => setControl("2024")}>2024</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </div>
                                <div className="card-body ps-0 pt-3 pe-1 pb-1">
                                    <div id="chartTasksOverTime">
                                        <OverTimeChart />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-4 col-lg-6">
                            <div className="card">
                                <div className="card-header pb-0 border-0">
                                    <div className="clearfix">
                                        <h4 className="card-title mb-0">Projects Contributions</h4>
                                        <small className="d-block">84 New Tasks & 29 Guides</small>
                                    </div>
                                    <div className="clearfix ms-auto">
                                        <button type="button" className="btn btn-sm btn-light btn-square"><i className="bi bi-grid"></i></button>
                                    </div>
                                </div>
                                <div className="card-body px-3">
                                    <SocialBlogCard />
                                    <div className="d-flex align-items-center p-2 bg-action-light rounded my-1">
                                        <div className="avatar avatar-sm bg-white p-2">
                                            <img src={IMAGES.Google} alt="" />
                                        </div>
                                        <div className="clearfix ms-3">
                                            <h6 className="mb-0 fw-semibold">Piper Aerostar</h6>
                                            <span className="small d-block">piper-aircraft-class.jsp</span>
                                        </div>
                                        <div className="clearfix ms-auto">
                                            <span className="badge badge-sm bg-primary">0</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-4 col-lg-6">
                            <div className="card">
                                <div className="card-header pb-0 border-0">
                                    <div className="clearfix">
                                        <h4 className="card-title mb-0">New Contributors</h4>
                                        <small className="d-block">From total 482 Participants</small>
                                    </div>
                                    <Link to={"#"} className="btn btn-sm btn-light">View All</Link>
                                </div>
                                <div className="card-body px-3 py-3">
                                    <NewContributorsCard />
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-4 col-lg-6">
                            <div className="card">
                                <div className="card-header pb-0 border-0">
                                    <div className="clearfix">
                                        <h4 className="card-title mb-0">My Tasks</h4>
                                        <small className="d-block">From total 482 Participants</small>
                                    </div>
                                    <div className="clearfix">
                                        <Link to={"#"} className="btn btn-sm btn-light">View All</Link>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <CustomerTask />
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-4 col-lg-6">
                            <div className="card">
                                <div className="card-header pb-0 border-0">
                                    <div className="clearfix">
                                        <h4 className="card-title mb-0">Latest Files</h4>
                                        <small className="d-block">Total 382 fiels, 2,6GB space usage</small>
                                    </div>
                                    <div className="clearfix">
                                        <Link to={"#"} className="btn btn-sm btn-light">View All</Link>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <LatestFileBlog /> 
                                </div>
                                <div className="card-footer border-0 pt-0">
                                    <div className="alert alert-primary outline-dashed border-2 py-3 px-3 d-flex align-items-center mb-0">
                                        {SVGICON.FileUploader}                                        
                                        <div className="mx-3">
                                            <h6 className="fw-semibold mb-0">Quick file uploader</h6>
                                            <p className="mb-0">Drag & Drop or choose files from computer</p>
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
export default ProjectsDetails;