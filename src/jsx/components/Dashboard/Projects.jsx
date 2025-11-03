import { useRef, useState } from 'react';
import {Link} from 'react-router-dom';
import { IMAGES, SVGICON } from '../../constant/theme';
import CountUp from 'react-countup';
import { Dropdown } from 'react-bootstrap';
import EmployeeOffcanvas from '../../constant/EmployeeOffcanvas';
import PageTitle from '../../layouts/PageTitle';

const counterBlog = [
    { title: 'Completed', count : '24', colorstyle: 'success', icon: SVGICON.Complete  },
    { title: 'In Progress', count : '12', colorstyle: 'info', icon: SVGICON.Progress  },
    { title: 'Not Started', count : '17', colorstyle: 'warning', icon: SVGICON.Started},
    { title: 'Not Started', count : '15', colorstyle: 'danger', icon: SVGICON.Canceled},
];
const advertising = [
    {boxid:'11', title: '1', status:'In Progress',  theme: 'info'},
    {boxid:'12', title: '2', status:'Complete', theme: 'success'},
    {boxid:'13', title: '3', status:'Pending', theme: 'danger'},
    {boxid:'14', title: '4', status:'In Progress',  theme: 'info'},
    {boxid:'15', title: '5', status:'Pending',  theme: 'danger'},
    {boxid:'16', title: '6', status:'Complete', theme: 'success'},
    {boxid:'17', title: '7', status:'In Progress', theme: 'info'},
    {boxid:'18', title: '8', status:'Pending', theme: 'danger'},
];

const Projects = () => {   
    const [dropValue, setDropValue] = useState(advertising);
    const projectAction = (id, value)	=> {
		let temp = dropValue.map((data) => {
			if (id === data.boxid) {
				return { ...data, status: value };
			}
			return data;
		});
		setDropValue(temp);
	};
    const project = useRef();
    return (
        <>
            <PageTitle motherMenu="Dashboard" activeMenu={"Projects"}  />
            <div className="container-fluid">
                <div className="row">
                    {counterBlog.map((data, index)=>(                        
                        <div className="col-xl-3 col-sm-6" key={index}>                           
                            <div className="card">
                                <div className="card-body d-flex align-items-center">
                                    <div className={`avatar avatar-lg rounded-circle border-0 avatar-${data.colorstyle}`}>                                        
                                        {data.icon}
                                    </div>
                                    <div className="ms-3">                                        
                                        <h2 className={`mb-1 text-${data.colorstyle}`}>
                                            <CountUp  end={data.count} duration="5"/> 
                                        </h2>
                                        <span className="fw-semibold text-secondary">Total Completed</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h5 className="mb-0">Tasks Summary</h5>                        
                        <div className="d-flex align-items-cente">
                            <Link to={"/task-summary"} className='btn btn-square btn-secondary btn-sm'>
                                {SVGICON.FourDots}
                            </Link>
                            <Link to={"#"} className="btn btn-primary btn-sm ms-2"
                                onClick={()=>project.current.showEmployeModal()}
                            >+ Add Task</Link>
                        </div>                        
                    </div>
                    {dropValue.map((item, ind)=>(
                        <div className="col-xxl-3 col-xl-4 col-md-6" key={ind}>
                            <div className="card">
                                <div className="card-header">
                                    <h5 className="mb-0 card-title"># {item.title} . Advertising Platform AD.</h5>
                                </div>
                                <div className="card-body">
                                    <div className="clearfix d-flex">
                                        <img src={IMAGES.smallavatar2} className="avatar avatar-sm rounded-circle me-2" alt="" />
                                        <div className='clearfix'>
                                            <h6 className="mb-0 fw-semibold">Cedric Kelly</h6>
                                            <span className="small">06 May 2025</span>	
                                        </div>	
                                    </div>
                                    <p className="my-3">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                                    <div className='clearfix'>
                                        <h6 className="mb-1 fw-medium">Team</h6>
                                        <div className="avatar-list avatar-list-stacked">
                                            <img src={IMAGES.smallavatar6} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="small" />{" "}
                                            <img src={IMAGES.smallavatar5} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="small" />{" "}
                                            <img src={IMAGES.smallavatar1} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="small" />{" "}
                                            <img src={IMAGES.smallavatar5} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="small" />{" "}
                                            <img src={IMAGES.smallavatar6} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="small" />
                                        </div>
                                    </div>
                                    <div className="mt-3">
                                        <div className="d-flex justify-content-between">
                                            <span>Project Complete</span>
                                            <span>60%</span>
                                        </div>
                                        <div className="progress mt-2">
                                            <div className={`progress-bar bg-${item.theme}`} style={{width:"60%"}}></div>
                                        </div>
                                    </div>                                    
                                </div>
                                <div className="card-footer d-flex justify-content-between flex-wrap">                                   
                                    <p className="mb-0 fw-medium">Due <span className={`text-${item.theme}`}>: 2025-09-02</span></p>                                   
                                    <Dropdown className="dropdown-badge dropdown-sm">
                                        <Dropdown.Toggle as="div" 
                                            className={`btn btn-xs light ${item.status === "In Progress" ? "btn-info" : item.status === "Complete" ? "btn-success" : item.status === "Pending" ? "btn-danger" : "btn-warning"}`}
                                        >{item.status}
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu className='dropdown-badge-menu'>
                                            <Dropdown.Item  onClick={()=>projectAction(item.boxid,'In Progress')}>In Progress</Dropdown.Item>
                                            <Dropdown.Item onClick={()=>projectAction(item.boxid,'Pending')}>Pending</Dropdown.Item>
                                            <Dropdown.Item onClick={()=>projectAction(item.boxid,'Testing')}>Testing</Dropdown.Item>
                                            <Dropdown.Item onClick={()=>projectAction(item.boxid ,'Complete')}>Complete</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
			</div>
            <EmployeeOffcanvas 
                ref={project}
                Title="New Task"
            />
        </>
    );
};

export default Projects;