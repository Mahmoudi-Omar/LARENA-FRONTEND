import { Link } from "react-router-dom";
import { IMAGES } from "../../../constant/theme";

const TimeLineIcon = ({Icon}) =>{
    return(
        <div className="timeline-media"> 
            <i className={Icon} />
        </div>
    )
}

const TimeLineSubtitle = ({title, time, Name}) =>{
    return(
        <div className="clearfix">
            <h6 className="mb-0">{title}</h6>
            <span className="small d-block">{time} <span className="text-primary">{Name}</span></span>
        </div>
    )
}

const timeLineImageBlog = [
    { image: IMAGES.Screen1},{ image: IMAGES.Screen2},{ image: IMAGES.Screen3}
];

const MediaBlog = [
    {img : IMAGES.PdfFile, name:"Airplus Guideline" , size:"1.5MB"},
    {img : IMAGES.CssFile, name:"FureStibe requirements" , size:"9KB"},
    {img : IMAGES.CsvFile, name:"FureStibe styles" , size:"52KB"},
];

function TabActivityData() {
    return (
        <div className="widget-timeline2 pb-3">
            <ul className="timeline">
                <li>                    
                    <TimeLineIcon Icon="las la-book-open" />
                    <div className="timeline-panel">                      
                        <TimeLineSubtitle title="StumbleUpon has been acquired by Grok." time="3:30 PM by" Name="You" />
                        <div className="px-3 py-3 mt-3 border rounded">
                            <div className="row align-items-center">
                                <div className="col-xxl-4 col-lg-12 mb-2 mb-sm-3 mb-xxl-0">
                                    <h6 className="mb-0">Meeting with customer</h6>
                                </div>
                                <div className="col-md-2 col-sm-3 mb-2 mb-sm-0 ms-xxl-auto">
                                    <span className="badge badge-sm text-bg-light">UI Design</span>
                                </div>
                                <div className="col-xxl-3 col-sm-3 col-6">
                                    <div className="avatar-list-stacked">
                                        <div className="avatar avatar-xs avatar-primary border-2 rounded-circle border-white">
                                            <img src={IMAGES.smallavatar2} alt="" />
                                        </div>
                                        <div className="avatar avatar-xs avatar-success border-2 rounded-circle border-white">
                                            <img src={IMAGES.smallavatar4} alt="" />
                                        </div>
                                        <div className="avatar avatar-xs text-bg-primary rounded-circle border-2 border-white">S</div>
                                    </div>
                                </div>
                                <div className="col-xxl-1 col-sm-3 col-6 mt-sm-2 mt-sm-0">
                                    <span className="badge badge-info badge-sm light">In Progress</span>
                                </div>
                                <div className="col-xxl-2 col-lg-2 col-sm-3 col-6 text-sm-end mt-2 mt-sm-0">
                                    <Link to={"#"} className="btn btn-sm btn-light">View</Link>
                                </div>
                            </div>
                        </div>
                        <div className="px-3 py-3 mt-3 border rounded">
                            <div className="row align-items-center">
                                <div className="col-xxl-4 col-lg-12 mb-2 mb-sm-3 mb-xxl-0">
                                    <h6 className="mb-0">User Module Testing</h6>
                                </div>
                                <div className="col-md-2 col-sm-3 mb-2 mb-sm-0 ms-xxl-auto">
                                    <span className="badge badge-sm text-bg-light">Phase 2.6 QA</span>
                                </div>
                                <div className="col-xxl-3 col-sm-3 col-6">
                                    <div className="avatar-list-stacked">
                                        <div className="avatar avatar-xs text-bg-warning rounded-circle border-2 border-white">A</div>
                                        <div className="avatar avatar-xs text-bg-success rounded-circle border-2 border-white">R</div>
                                    </div>
                                </div>
                                <div className="col-xxl-1 col-sm-3 col-6 mt-sm-2 mt-sm-0">
                                    <span className="badge badge-success badge-sm light">Completed</span>
                                </div>
                                <div className="col-xxl-2 col-lg-2 col-sm-3 col-6 text-sm-end mt-2 mt-sm-0">
                                    <Link to={"#"} className="btn btn-sm btn-light">View</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
                <li>                    
                    <TimeLineIcon Icon="las la-user" />
                    <div className="timeline-panel">                        
                        <TimeLineSubtitle  title="Mashable, an online news platform and blog, is now live." time="04:12 PM by" Name="Jackson"/>
                    </div>
                </li>
                <li>                    
                    <TimeLineIcon Icon="las la-link" />
                    <div className="timeline-panel">                        
                        <TimeLineSubtitle  title="05 New Project Files Uploaded" time="12:25 PM by" Name="You"/>
                        <div className="p-md-4 p-3 mt-3 border rounded">
                            <div className="row g-3">
                                {MediaBlog.map((item, ind)=>(
                                    <div className="col-xxl-3 col-xl-4 col-sm-6" key={ind}>
                                        <div className="d-flex align-items-center">
                                            <div className="me-3">
                                                <img src={item.img} width="35" alt="" />
                                            </div>
                                            <div className="clearfix">
                                                <h6 className="mb-0">{item.name}</h6>
                                                <span className="small">{item.size}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}                               
                            </div>
                        </div>
                    </div>
                </li>
                <li>                    
                    <TimeLineIcon Icon="las la-file-alt" />
                    <div className="timeline-panel">
                        <div className="clearfix">
                            <h6 className="mb-0"><Link to={"#"} className="text-primary">React.js</Link> was merged into <strong>Google</strong> Task task</h6>
                            <span className="small d-block">12:38 PM by <span className="text-primary">Jogn Walles</span></span>
                        </div>
                    </div>
                </li>
                <li>                   
                    <TimeLineIcon Icon="las la-book-open" />
                    <div className="timeline-panel">
                        <div className="clearfix">
                            <h6 className="mb-0">Hughes Fold has generated and assigned a new task to you 
                                <Link to={"#"} className="text-primary"> Design a Multi-step Registration Form.</Link> 
                            </h6>
                            <span className="small d-block">11:02 PM by <span className="text-primary">Hughes</span></span>
                        </div>
                    </div>
                </li>
                <li>                    
                    <TimeLineIcon Icon="las la-image" />
                    <div className="timeline-panel">                        
                        <TimeLineSubtitle  title="3 Dashboard concepts uploaded" time="1:56 PM by" Name="You"/>
                        <div className="p-md-4 p-3 mt-3 border rounded">
                            <div className="row g-3">
                                {timeLineImageBlog.map((item, ind)=>(
                                    <div className="col-md-2 col-4" key={ind}>
                                        <img src={item.image} alt="timeline"  className="w-100 rounded" />
                                    </div>
                                ))}                               
                            </div>
                        </div>
                    </div>
                </li>
                <li>                    
                    <TimeLineIcon Icon="las la-book-open" />
                    <div className="timeline-panel">
                        <div className="clearfix">
                            <h6 className="mb-0">You have been assigned a new task by Hughes Fold: 
                                <Link to={"#"} className="text-primary">Design a Multi-step Registration Form.</Link> 
                            </h6>
                            <span className="small d-block">11:02 PM by <span className="text-primary">Hughes</span></span>
                        </div>
                    </div>
                </li>
                <li>                    
                    <TimeLineIcon Icon="las la-credit-card" />
                    <div className="timeline-panel">                        
                        <TimeLineSubtitle  title="You have received your monthly Affiliate Fee" time="2:08 PM by" Name="IndianCoder Team"/>
                        <div className="row">
                            <div className="col-lg-8">
                                <div className="alert alert-primary outline-dashed border-2 d-sm-flex align-items-center px-4 py-3 mb-0 mt-3">
                                    <i className="fa-solid fa-building-columns fs-3 text-primary align-self-start mt-1"></i>
                                    <div className="mx-sm-3 my-3 my-sm-0">
                                        <h6 className="mb-0 fw-semibold">Transfer Your Funds to Your Bank</h6>
                                        <p className="mb-0">Safely transfer your money to your bank account for a fee of $50.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
                <li>
                    <TimeLineIcon Icon="las la-book-open" />                    
                    <div className="timeline-panel">
                        <div className="clearfix">
                            <h6 className="mb-0"><Link to={"#"} className="text-primary">React.js</Link> was merged into <strong>Google</strong> Task task</h6>
                            <span className="small d-block">12:38 PM by <span className="text-primary">Jogn Walles</span></span>
                        </div>
                    </div>
                </li>
            </ul>
        </div>
    )

}
export default TabActivityData; 