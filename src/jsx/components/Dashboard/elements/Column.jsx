
import { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { Droppable } from "@hello-pangea/dnd";
import { IMAGES } from "../../../constant/theme";
import { Dropdown } from "react-bootstrap";



const Column = ({ column, tasks }) => {
 
  const [priority, setPriority] = useState(tasks); 

  const handleSelect = (id, value)	=> {
		let temp = priority.map((data) => {
			if (id === data.emplid) {
				return { ...data, select: value };
			}
			return data;
		});
		setPriority(temp);
	};
	const handleAction = (id, value)	=> {
		let temp = priority.map((data) => {
			if (id === data.emplid) {
				return { ...data, status: value };
			}
			return data;
		});
		setPriority(temp);
	};
  return (
    <>
        <div className="col">
            <div className="ic-task-summary dropzoneContainer">               
                  {column.title}
                  <Droppable droppableId={column.id}>
                      {(droppableProvided, droppableSnapshot) => (
                        <div     
                          // className="h-100"
                          className=""
                            ref={droppableProvided.innerRef}
                            {...droppableProvided.droppableProps}
                        >
                          {tasks.map((task, index) => (
                              <Draggable key={task.id} draggableId={`${task.id}`} index={index}>
                                {(draggableProvided, draggableSnapshot) => (
                                  <div className="card draggable-handle draggable"
                                      ref={draggableProvided.innerRef}
                                      {...draggableProvided.draggableProps}
                                      {...draggableProvided.dragHandleProps}
                                  >
                                  
                                        <div className="card-body">
                                            <div className="mb-2">
                                              <h6 className="mb-0">{task.content}</h6>
                                              <span className="small d-block">INV-100023456</span>
                                            </div>
                                            {index % 2 === 0 ?
                                              <div className="avatar-list avatar-list-stacked">
                                                  <img src={IMAGES.smallavatar6} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="avar1"/>{" "}
                                                  <img src={IMAGES.smallavatar5} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="avat2"/>{" "}
                                                  <img src={IMAGES.smallavatar1} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="avat3"/>{" "}
                                                  <img src={IMAGES.smallavatar2} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="ava4"/>{" "}
                                                  <img src={IMAGES.smallavatar5} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="ava5"/>
                                              </div>
                                              :

                                              <div className="avatar-list avatar-list-stacked">
                                                  <img src={IMAGES.smallavatar6} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="avar1"/>{" "}
                                                  <img src={IMAGES.smallavatar5} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="avat2"/>{" "}
                                                  <img src={IMAGES.smallavatar1} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="avat3"/>{" "}
                                                  <img src={IMAGES.smallavatar2} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="ava4"/>{" "}
                                              </div>
                                            }
                                            <div className="my-2">
                                              <span className="badge-sm badge-primary light me-2">Issue</span>
                                              <span className="badge-sm badge-primary light">HTML</span>
                                            </div>
                                            <div className="d-flex align-items-center">
                                              <p className="mb-0 fw-medium text-secondary me-2">Status</p>                                                
                                              <Dropdown className="dropdown-badge dropdown-sm">
                                                  <Dropdown.Toggle as="div" 
                                                    className={`btn btn-xs light ${task.status === "In Progress" ? "btn-info" : task.status === "Complete" ? "btn-success" : task.status === "Pending" ? "btn-danger" : "btn-warning"}`}
                                                    
                                                  >
                                                    {task.status}
                                                  </Dropdown.Toggle>
                                                  <Dropdown.Menu className='dropdown-badge-menu'>
                                                    <Dropdown.Item  onClick={()=>handleAction(task.dropid,'In Progress')}>In Progress</Dropdown.Item>
                                                    <Dropdown.Item onClick={()=>handleAction(task.dropid,'Pending')}>Pending</Dropdown.Item>
                                                    <Dropdown.Item onClick={()=>handleAction(task.dropid,'Testing')}>Testing</Dropdown.Item>
                                                    <Dropdown.Item onClick={()=>handleAction(task.dropid,'Complete')}>Complete</Dropdown.Item>
                                                  </Dropdown.Menu>
                                              </Dropdown>
                                            </div>                                              
                                        </div>	
                                        <div className="card-footer d-flex justify-content-between">
                                            <div className="clearfix">
                                                  <span className="fs-12 text-primary d-block fw-medium">Start Date</span>
                                                  <span className="fs-13">06 Feb 2023</span>
                                            </div>
                                            <div className="clearfix">
                                                  <span className="fs-12 text-primary d-block fw-medium">End Date</span>
                                                  <span className="fs-13">06 Feb 2023</span>
                                            </div>
                                            <div className="clearfix">
                                                <span className="fs-12 text-primary d-block fw-medium">Priority</span>
                                                <Dropdown className="dropdown-badge dropdown-sm">
                                                  <Dropdown.Toggle as="div" className={`btn btn-xs light ${task.select ==="High" ? "btn-success": task.select === "Medium" ? "btn-primary" : "btn-danger"}`}
                                                  >
                                                    {task.select}
                                                  </Dropdown.Toggle>
                                                  <Dropdown.Menu className='dropdown-badge-menu'>
                                                    <Dropdown.Item onClick={()=>handleSelect(task.dropid,'High')}>High</Dropdown.Item>
                                                    <Dropdown.Item onClick={()=>handleSelect(task.dropid,'Medium')}>Medium</Dropdown.Item>
                                                    <Dropdown.Item onClick={()=>handleSelect(task.dropid,'Low')}>Low</Dropdown.Item>																	
                                                  </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </div>
                                    
                                  </div>
                                )}
                              </Draggable>
                          ))}
                        </div>
                      )}
                  </Droppable>
                
            </div>
        </div>
          
    </>
  );
};

export default Column;
