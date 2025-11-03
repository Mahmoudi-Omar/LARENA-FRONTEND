import {useState, useRef, useEffect} from 'react';
import {Link} from 'react-router-dom';
import EmployeeOffcanvas from '../../constant/EmployeeOffcanvas';
import InviteCustomer from '../../constant/ModalList';
import { IMAGES } from '../../constant/theme';
import PageTitle from '../../layouts/PageTitle';

const tableData = [
    {image:IMAGES.smallavatar1, name:'Biam Lucas', email:'demo1@gmail.com', tags:'Customer', phone:'(123) 456 789 ', status:'Avalible', dob:'06 Sep 2092'},  
    {image:IMAGES.smallavatar2, name:'Hrayson Leo', email:'demo2@gmail.com', tags:'Customer',tags2:'Lead', phone:'(123) 456 789 ', status:'In Progress', dob:'15 Jan 2095'},  
    {image:IMAGES.smallavatar3, name:'Jack Luca', email:'demo3@gmail.com', tags:'Lead', phone:'(123) 456 789 ', status:'Cancelled', dob:'10 Jan 2095'},  
    {image:IMAGES.smallavatar4, name:'Crayson Leo', email:'demo4@gmail.com', tags:'Customer',tags2:'Lead', phone:'(123) 456 789', status:'Avalible', dob:'17 Feb 2093'},  
    {image:IMAGES.smallavatar5, name:'Sack Luca', email:'demo5@gmail.com', tags:'Lead', phone:'(123) 456 789 ', status:'In Progress', dob:'26 Mar 2094'},  
    {image:IMAGES.smallavatar7, name:'Pogan Liam', email:'demo6@gmail.com', tags:'Important', phone:'(123) 456 789 ', status:'Cancelled', dob:'24 July 2096'},  
    {image:IMAGES.smallavatar6, name:'Benjamin William', email:'demo7@gmail.com', tags:'Important',tags2:'Lead', phone:'(123) 456 789', status:'Cancelled', dob:'18 Jan 2090'},  
    {image:IMAGES.smallavatar8, name:'Ethan Lucas', email:'demo1@gmail.com', tags:'Customer', phone:'(123) 456 789 ', status:'In Progress', dob:'08 April 2091'},  
    {image:IMAGES.smallavatar9, name:'Mrayson Levi', email:'demo2@gmail.com', tags:'Customer',tags2:'Lead', phone:'(123) 456 789 ', status:'Avalible', dob:'06 Jan 2095'},  
    {image:IMAGES.smallavatar5, name:'Nack Luca', email:'demo3@gmail.com', tags:'Lead', phone:'(123) 456 789 ', status:'Cancelled', dob:'18 Jan 2090'},  
    {image:IMAGES.smallavatar1, name:'Logan Liam', email:'demo7@gmail.com', tags:'Important', phone:'(123) 456 789 ', status:'In Progress', dob:'26 Mar 2094'},  
    {image:IMAGES.smallavatar3, name:'Lenjamin William', email:'demo8@gmail.com', tags:'Important', tags2:'Lead', phone:'(123) 456 789 ', status:'Cancelled', dob:'30 Mar 2089'},  
    {image:IMAGES.smallavatar4, name:'Theodore William', email:'demo10@gmail.com', tags:'Supplier', phone:'(123) 456 789 ', status:'Avalible', dob:'06 Jan 2095'},  
];

const headersTitle = [
    {label:'Name', key:'name'}, 
    {label:'Email', key:'email'}, 
    {label:'Tags', key:'tags'}, 
    {label:'Tags', key:'tags2'}, 
    {label:'Phone', key:'phone'}, 
    {label:'Status', key:'status'}, 
    {label:'DOB', key:'dob'}, 
    
]

const csvlink = {
    headers : headersTitle,
    data : tableData,
    filename: "csvfile.csv"
}

const Contacts = () => {
    const addcontact = useRef();
    const custom = useRef();
    const [data, setData] = useState(
		document.querySelectorAll("#contacts-tbl_wrapper tbody tr")
	);
	const sort = 13;
	const activePag = useRef(0);
	const [test, settest] = useState(0);
	const chageData = (frist, sec) => {
		for (var i = 0; i < data.length; ++i) {
			if (i >= frist && i < sec) {
				data[i].classList.remove("d-none");
			} else {
				data[i].classList.add("d-none");
			}
		}
	};
   
   useEffect(() => {
      setData(document.querySelectorAll("#contacts-tbl_wrapper tbody tr"));
	}, [test]);

   activePag.current === 0 && chageData(0, sort);
   let paggination = Array(Math.ceil(data.length / sort))
      .fill()
      .map((_, i) => i + 1);
	const onClick = (i) => {
		activePag.current = i;
		chageData(activePag.current * sort, (activePag.current + 1) * sort);
		settest(i);
	};
   
	const checkbox = document.querySelectorAll(".sorting_2 input");
	const motherCheckBox = document.querySelector(".sorting_asc_1 input");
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
            <PageTitle motherMenu={'Dashboard'} activeMenu={'Contacts'}/>
            <div className="container-fluid">
				<div className="row">
					<div className="col-xl-12 active-p">
						<div className="d-flex flex-wrap gap-2 align-items-center justify-content-between mb-4">
							<h4 className="mb-0">Contacts</h4>
							<div className='clearfix'>
								<Link to={"#"} className="btn btn-primary btn-sm me-1" data-bs-toggle="offcanvas"
                                    onClick={()=>addcontact.current.showEmployeModal()}
                                >
                                    + Add Contacts
                                </Link>
								{" "} <button type="button" className="btn btn-secondary btn-sm ms-1" 
                                    onClick={()=>custom.current.showInviteModal()}       
                                >
                                    + Invite Customer
								</button>
							</div>
						</div>
                        <div className="card h-auto">
                            <div className="card-body px-2 pt-3 pb-2">
                                <div className="table-responsive check-wrapper">                                    
                                    <div id="contacts-tbl_wrapper" className="dataTables_wrapper no-footer">
                                        <table id="projects-tbl" className="table table-sm table-row-rounded table-borderless table-sm-responsive text-nowrap mb-2">
                                            <thead>
                                                <tr>
                                                    <th className="sorting_asc_1" >
                                                        <div className="form-check custom-checkbox ms-0">
                                                            <input type="checkbox" className="form-check-input checkAllInput" required="" 
                                                                onClick={() => checkboxFun("all")}
                                                            />                                                            
                                                        </div>
                                                    </th>
                                                    <th className="mw-150">Name</th>
                                                    <th className="mw-100">Email</th>
                                                    <th className="mw-150">Tags</th>
                                                    <th className="mw-100">Phone</th>
                                                    <th className="mw-100">Status</th>
                                                    <th className="mw-100">Dob</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {tableData.map((item, index)=>(
                                                    <tr key={index}>
                                                        <td className="sorting_2">
                                                            <div className="form-check11custom-checkbox">
                                                                <input type="checkbox" className="form-check-input" 
                                                                    id={`contact${index+101}`} required="" 
                                                                    onClick={() => checkboxFun()}
                                                                />                                                                
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <img src={item.image} className="avatar avatar-xs rounded-circle border border-2 border-white" alt="" />
                                                                <p className="mb-0 ms-2">{item.name}</p>	
                                                            </div>
                                                        </td>
                                                        <td>{item.email}</td>
                                                        
                                                        <td className="pe-0">
                                                            <span 
                                                                className={`badge light badge-sm badge-${item.tags === 'Important' ? 'secondary': 
                                                                    item.tags === 'Customer' ? 'success' : item.tags==='Supplier' ? 'danger' : 'warning' }
                                                                `}
                                                            >
                                                                {item.tags}
                                                            </span>{" "}
                                                            <span className="badge badge-warning border-0 badge-sm">
                                                                {item.tags2}
                                                            </span>
                                                        </td>
                                                        <td className="pe-0">{item.phone}</td>
                                                        <td className="pe-0">
                                                            <span className="d-flex align-items-center"><i 
                                                                className=
                                                                {`fa-solid fa-circle fs-8 me-1 text-${item.status==='Avalible' ? 'success' : 
                                                                    item.status==='Cancelled' ? 'danger': 'primary' }`} 
                                                                 />
                                                                {item.status}
                                                            </span>
                                                        </td>
                                                        <td><span>{item.dob}</span></td>
                                                    </tr>
                                                ))}
                                            </tbody>                                
                                        </table>                                       
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <EmployeeOffcanvas 
                ref={addcontact}
                Title="Add Contacts"
            />
            <InviteCustomer
                ref={custom}
                Title="Invite Customer"
            />
        </>
    );
};

export default Contacts;