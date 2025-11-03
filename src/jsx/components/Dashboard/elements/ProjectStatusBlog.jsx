import React,{useState} from 'react';
import ProjectStatusBlogDonutChart from './ProjectStatusBlogDonutChart';
import { Dropdown } from 'react-bootstrap';

const mediaBlog = [
    {title: 'Completed Projects', color: "primary", number:"40"},
    {title: 'Progress Projects', color: "success", number:"20"},
    {title: 'Cancelled Projects', color: "danger", number:"10"},
    {title: 'Yet to Start', color: "warning", number:"30"},
];
const ProjectStatusBlog = ({title}) => {
    const [globalSelect, setGlobalSelect] = useState('Today');
    return (
        <>
            <div className="card">
                <div className="card-header pb-0 border-0">                    
                    <div>
                        <h4 className="card-title">{title}</h4>
                    </div>                 
                    <Dropdown className='global-drop'>
                        <Dropdown.Toggle as="div" className='i-false global-drop-toggle'>                            
                            {globalSelect}{" "}
                            <i className="fa-solid fa-chevron-down" /> 
                        </Dropdown.Toggle>
                        <Dropdown.Menu className='global-drop-menu'>
                            <Dropdown.Item onClick={()=>setGlobalSelect('Today')}>Today</Dropdown.Item>
                            <Dropdown.Item onClick={()=>setGlobalSelect('Week')}>Week</Dropdown.Item>
                            <Dropdown.Item onClick={()=>setGlobalSelect('Month')}>Month</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
                <div className="card-body pb-2">                    
                    <ProjectStatusBlogDonutChart />
                    <div className="clearfix mt-3">
                        {mediaBlog.map((data, ind)=>(
                            <div className="d-flex justify-content-between mb-2" key={ind}>
                                <div className="text-black">                                    
                                    <i className={`fa-solid fa-square me-2 text-${data.color}`} />
                                    {data.title}
                                </div>
                                <span>{data.number}</span>
                            </div>	
                        ))}                        
                    </div>
                </div>
            </div>  
        </>
    );
};

export default ProjectStatusBlog;