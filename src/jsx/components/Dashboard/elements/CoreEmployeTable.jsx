import { useRef} from 'react';
import {Link} from 'react-router-dom';
import { IMAGES } from '../../../constant/theme';
import InviteCustomer from '../../../constant/ModalList';
import EmployeeOffcanvas from '../../../constant/EmployeeOffcanvas';

const tableData = [
    {emplid: '5002', image:IMAGES.smallavatar2, contact:'+12 123 456 7890', title:'Ankites Risher', email: 'abc@gmail.com', gender:'Male', location:'Brazil', status:'Active'},    
    {emplid: '5001', image:IMAGES.smallavatar4, contact:'+12 123 456 7890', title:'Ricky Antony', email: 'ra@gmail.com', gender:'Female', location:'India', status:'Deactive'},    
    {emplid: '5003', image:IMAGES.smallavatar3, contact:'+12 123 456 7890', title:'Ricky M', email: 'pqr@gmail.com', gender:'Mal', location:'France', status:'Active'},    
    {emplid: '5005', image:IMAGES.smallavatar5, contact:'+12 123 456 7890', title:'Honey Risher', email: 'xyz@gmail.com', gender:'Male', location:'USA', status:'Deactive'},    
    {emplid: '5004', image:IMAGES.smallavatar6, contact:'+12 123 456 7890', title:'Elijah James', email: 'stuy@gmail.com', gender:'Female', location:'Dubai', status:'Active'},    
    {emplid: '5006', image:IMAGES.smallavatar7, contact:'+12 123 456 7890', title:'Ricky Risher', email: 'xyz@gmail.com', gender:'Male', location:'USA', status:'Deactive'} ,
    {emplid: '5007', image:IMAGES.smallavatar8, contact:'+12 123 456 7890', title:'Honey Risher', email: 'xyz@gmail.com', gender:'Male', location:'Dubai', status:'Active'},    
    {emplid: '5008', image:IMAGES.smallavatar9, contact:'+12 123 456 7890', title:'Elijah Risher', email: 'xyz@gmail.com', gender:'Female', location:'France', status:'Active'}  ,
    {emplid: '5009', image:IMAGES.smallavatar2, contact:'+12 123 456 7890', title:'Ankites Risher', email: 'abc@gmail.com', gender:'Male', location:'Brazil', status:'Active'},    
    {emplid: '5011', image:IMAGES.smallavatar4, contact:'+12 123 456 7890', title:'Ricky Antony', email: 'ra@gmail.com', gender:'Female', location:'India', status:'Deactive'},    
    {emplid: '5012', image:IMAGES.smallavatar3, contact:'+12 123 456 7890', title:'Ricky M', email: 'pqr@gmail.com', gender:'Mal', location:'France', status:'Active'},    
    {emplid: '5014', image:IMAGES.smallavatar5, contact:'+12 123 456 7890', title:'Honey Risher', email: 'xyz@gmail.com', gender:'Male', location:'USA', status:'Deactive'},    
    {emplid: '5015', image:IMAGES.smallavatar6, contact:'+12 123 456 7890', title:'Elijah James', email: 'stuy@gmail.com', gender:'Female', location:'Dubai', status:'Active'},    
          
];

const headersTitle = [
    {label:'Employee ID', key:'emplid'}, 
    {label:'Employee Name', key:'title'}, 
    {label:'Email Address', key:'email'}, 
    {label:'Contact Number', key:'contact'}, 
    {label:'Gender', key:'gender'}, 
    {label:'Location', key:'location'}, 
    {label:'Status', key:'status'}, 
]

const csvlink = {
    headers : headersTitle,
    data : tableData,
    filename: "csvfile.csv"
}

const CoreEmployeTable = () => {
    const invite = useRef();
    const employe = useRef();

    return (
        <>
            <div className="card">            
                <div className="card-header border-0 d-sm-flex d-block align-items-center">
                    <h4 className="card-title">Employees</h4>
                    <div className="clearfix">                        
                        <Link to={"#"} className="btn btn-primary btn-sm m-1" data-bs-toggle="offcanvas"
                            onClick={()=>employe.current.showEmployeModal()}
                        >+ Add Employee</Link> {" "}
                        <button type="button" className="btn btn-secondary btn-sm m-1" 
                            onClick={() => invite.current.showInviteModal()}
                        >+ Invite Employee
                        </button>
                    </div>
                </div>
                <div className="card-body table-card-body px-0 pt-0 pb-2">
                    <div className="table-responsive check-wrapper">                           
                        <table id="projects-tbl" className="table table-sm table-sm-responsive table-bottom-borderless">
                            <thead className="table-light text-nowrap">
                                <tr>    
                                    <th className="sorting-disabled">
                                        <div className="form-check custom-checkbox">
                                            <input type="checkbox" className="form-check-input check-all" required="" />
                                        </div>
                                    </th>                                    
                                    <th className="mw-90">Employee ID</th>
                                    <th className="mw-160">Employee Name</th>
                                    <th className="mw-50">Email Address</th>
                                    <th className="mw-140">Contact Number</th>
                                    <th className="mw-50">Gender</th>
                                    <th className="mw-50">Location</th>
                                    <th className="mw-50">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tableData.map((item, index)=>(
                                    <tr key={index}>              
                                        <td>
                                            <div className="form-check custom-checkbox">
                                                <input type="checkbox" className="form-check-input check-input" required="" />
                                            </div>
                                        </td>                              
                                        <td><span>{item.emplid}</span></td>
                                        <td>
                                            
                                            <div className="d-flex">
                                                <img src={item.image} className="avatar avatar-sm me-2" alt="" />
                                                <div className="clearfix">
                                                    <h6 className="mb-0">{item.title}</h6>
                                                    <small>Web Designer</small>	
                                                </div>	
                                            </div>
                                        </td>
                                        <td><Link to={"#"} className="text-primary">{item.email}</Link></td>
                                        <td>
                                            <span>{item.contact}</span>
                                        </td>
                                        <td>
                                            <span>{item.gender}</span>
                                        </td>	
                                        <td>
                                            <span>{item.location}</span>
                                        </td>
                                        <td>
                                            <span className={`badge light border-0 ${item.status==="Active" ? 'badge-success' : 'badge-danger'}`}>{item.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>                                
                        </table>                                                   
                    </div>
                </div>
            </div>           
            <EmployeeOffcanvas 
                ref={employe}
                Title="Add Employee"
            />
            <InviteCustomer
                ref={invite}                
                Title="Invite Employee"
            />
        
        </>
    );
};


export default CoreEmployeTable;