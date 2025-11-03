 
import {useState,  useEffect} from 'react';
import { IMAGES } from '../../../constant/theme';
import { Dropdown } from 'react-bootstrap';

const tableData = [
    {emplid: '1001', postion:'Software Engineer', week:'Monday', date:'12 Jan 2023', image:IMAGES.smallavatar1, title:'Ricky Antony', email: 'ra@gmail.com'},    
    {emplid: '1002', postion:'App Developer', week:'Tuesday', date:'14 Feb 2023', image:IMAGES.smallavatar2, title:'Ankites Risher', email: 'abc@gmail.com'},    
    {emplid: '1003', postion:'Computer Engineer', week:'Wednesday', date:'16 March 2023', image:IMAGES.smallavatar3, title:'Ricky M', email: 'pqr@gmail.com'},    
    {emplid: '1004', postion:'Software Engineer', week:'Tuesday', date:'15 April 2023', image:IMAGES.smallavatar1, title:'Elijah James', email: 'stuy@gmail.com',},    
    {emplid: '1005', postion:'Computer Engineer', week:'Friday', date:'13 May 2023', image:IMAGES.smallavatar2, title:'Honey Risher', email: 'xyz@gmail.com'},    
    {emplid: '1006', postion:'App Developer', week:'Monday', date:'21 June 2023', image:IMAGES.smallavatar2, title:'Honey Risher', email: 'xyz@gmail.com'},    
    {emplid: '1007', postion:'Software Engineer', week:'Tuesday', date:'22 July 2023', image:IMAGES.smallavatar2, title:'Ankites Risher', email: 'abc@gmail.com'},    
    {emplid: '1008', postion:'Computer Engineer', week:'Wednesday', date:'24 Aug 2023', image:IMAGES.smallavatar3, title:'Ricky M', email: 'pqr@gmail.com'},    
    {emplid: '1009', postion:'Software Engineer', week:'Monday', date:'20 Sep 2023', image:IMAGES.smallavatar1, title:'Ricky Antony', email: 'ra@gmail.com',},    
    {emplid: '1010', postion:'Computer Engineer', week:'Tuesday', date:'02 Oct 2023', image:IMAGES.smallavatar1, title:'Elijah James', email: 'stuy@gmail.com',},   
    {emplid: '1011', postion:'App Developer', week:'Friday', date:'03 Nov 2023', image:IMAGES.smallavatar2, title:'Ankites Risher', email: 'abc@gmail.com'},    
    {emplid: '1012', postion:'Software Engineer', week:'Monday', date:'05 Dec 2023', image:IMAGES.smallavatar1, title:'Ricky Antony', email: 'ra@gmail.com',},    
    {emplid: '1013', postion:'Computer Engineer', week:'Wednesday', date:'07 Jan 2023', image:IMAGES.smallavatar1, title:'Elijah James', email: 'stuy@gmail.com',},    
    {emplid: '1014', postion:'App Developer', week:'Friday', date:'02 Feb 2023', image:IMAGES.smallavatar3, title:'Ricky M', email: 'pqr@gmail.com'},    
    {emplid: '1015', postion:'Software Engineer', week:'Monday', date:'09 March 2023', image:IMAGES.smallavatar2, title:'Honey Risher', email: 'xyz@gmail.com'},    
];


const ListTab = () => {       
    const [data, setData] = useState(
		document.querySelectorAll("#user-tbl_wrapper tbody tr")
	);
	
	const [test, settest] = useState(0);	   
    useEffect(() => {
      setData(document.querySelectorAll("#user-tbl_wrapper tbody tr"));
	}, [test]);
   
	const checkbox = document.querySelectorAll(".sorting_20 input");
	const motherCheckBox = document.querySelector(".sorting_asc_11 input");
        const checkboxFun = (type) => {
        for (let i = 0; i < checkbox.length; i++) {
            const element = checkbox[i];
            if (type === "all") {
                if (motherCheckBox.checked) {
                    element.checked = true;
                } else {
                 element.checked = false;
                }
            } else {
                if (!element.checked) {
                motherCheckBox.checked = false;
                break;
                } else {
                    motherCheckBox.checked = true;
                }
            }
        }
    };
    return (
        <>
            <div className="card h-auto">            
                <div className="card-body table-card-body pt-0 px-0 pb-1">                    
                    <div className="table-responsive check-wrapper shorting">   
                        <div id="user-tbl_wrapper" className="dataTables_wrapper no-footer">
                            <table id="projects-tbl" className="table table-bottom-borderless table-sm mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="sorting_asc_11" >
                                            <div className="form-check custom-checkbox ms-0">
                                                <input type="checkbox" className="form-check-input checkAllInput" required="" 
                                                    onClick={() => checkboxFun("all")}
                                                />
                                                <label className="form-check-label" htmlFor="checkAll"></label>
                                            </div>
                                        </th>
                                        <th className="mw-200">User</th>
                                        <th className="mw-100">Email</th>
                                        <th className="mw-150">Position</th>
                                        <th className="mw-150">Date Of Joining</th>
                                        <th className="mw-150">Last Status</th>
                                        <th className="mw-100">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tableData.map((item, index)=>(
                                        <tr key={index}>
                                            <td className="sorting_20">
                                                <div className="form-check11custom-checkbox">
                                                    <input type="checkbox" className="form-check-input" 
                                                        id={`user${index+211}`} required="" 
                                                        onClick={() => checkboxFun()}
                                                    />
                                                    <label className="form-check-label" htmlFor={`user${index+211}`}></label>
                                                </div>
                                            </td>                                            
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <img src={item.image} className="avatar avatar-xs rounded-circle" alt="" />
                                                    <p className="mb-0 ms-2">{item.title}</p>	
                                                </div>
                                            </td>
                                            <td>{item.email}</td>
                                            <td>{item.postion}</td>
                                            <td>{item.date}</td>
                                            <td>{item.week}</td>
                                            <td>
                                                <Dropdown>
                                                    <Dropdown.Toggle as="div" className="btn btn-sm btn-primary light btn-square i-false">
                                                        <i className="fa-solid fa-ellipsis" />
                                                    </Dropdown.Toggle>
                                                    <Dropdown.Menu className="dropdown-menu-end" align="end">
                                                        <Dropdown.Item>Edit</Dropdown.Item>
                                                        <Dropdown.Item className='text-danger'>Delete</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>                                
                            </table>                            
                        </div>
                    </div>
                </div>
            </div>   
        </>
    );
};


export default ListTab;