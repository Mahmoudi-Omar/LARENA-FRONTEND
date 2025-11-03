import {useState, useRef, useEffect} from 'react';
import {Link} from 'react-router-dom';
import Select from 'react-select';
import DatePicker from "react-datepicker";
import Collapse from 'react-bootstrap/Collapse';

import PageTitle from '../../layouts/PageTitle';

const options = [
    { value: '2', label: 'Published' },
    { value: '3', label: 'Draft' },
    { value: '4', label: 'Trash' },
    { value: '5', label: 'Private' },
    { value: '6', label: 'Pending' }
]


const tableData = [
    {number:"1", title:"User Registration", date:'03 Feb, 2025'},
    {number:"2", title:"User Forgot Password", date:'04 Feb, 2025'},
    {number:"3", title:"User Activation", date:'05 Feb, 2025'},
    {number:"4", title:"User Login", date:'06 Feb, 2025'},
    {number:"5", title:"User Account Locked", date:'07 Feb, 2025'},    
];

const EmailTemplate = () =>{
    const [open, setOpen] = useState(true);
    const [open2, setOpen2] = useState(true);

    const [data, setData] = useState(
		document.querySelectorAll("#content_wrapper tbody tr")
	);
	const sort = 8;
	const activePag = useRef(0);
	const [test, settest] = useState(0);

	// Active data
	const chageData = (frist, sec) => {
		for (var i = 0; i < data.length; ++i) {
			if (i >= frist && i < sec) {
				data[i].classList.remove("d-none");
			} else {
				data[i].classList.add("d-none");
			}
		}
	};
   // use effect
   useEffect(() => {
      setData(document.querySelectorAll("#content_wrapper tbody tr"));
      //chackboxFun();
	}, [test]);

  
   // Active pagginarion
   activePag.current === 0 && chageData(0, sort);
   // paggination
   let paggination = Array(Math.ceil(data.length / sort))
      .fill()
      .map((_, i) => i + 1);

   // Active paggination & chage data
	const onClick = (i) => {
		activePag.current = i;
		chageData(activePag.current * sort, (activePag.current + 1) * sort);
		settest(i);
	};   
	
    const [deleteItem, setDeleteItem] = useState(tableData);
    const handleDelete = ind => {
        setDeleteItem(oldValues => {
          return oldValues.filter((_, i) => i !== ind)
        })
    }

    const [startDate, setStartDate] = useState(new Date());
    return(
        <>
            <PageTitle motherMenu={'Dashboard'} activeMenu="Email Template" />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-xl-12">                    
                        <div className="card card-collapse">                           
                            <div className="card-header">
								<h4 className="card-title"><i className="fa-sharp fa-solid fa-filter me-1 text-primary"></i> Filter</h4>
								<Link to={"#"} className={`collapse-indicator ${open ? 'collapsed' : '' }`} 
                                    onClick={() => setOpen(!open)}
                                >
									<i className="fa fa-angle-down"></i>
								</Link>
							</div>                    
                            <Collapse in={open}>                                
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-xxl-3 col-lg-4 col-sm-6 mb-3 mb-xxl-0">
                                            <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="Title" />
                                        </div>
                                        <div className="col-xxl-3 col-lg-4 col-sm-6 mb-3 mb-xxl-0">                                            
                                            <Select 
                                                isSearchable = {false}
                                                options={options} className="custom-react-select mb-3 mb-xxl-0"
                                            />
                                        </div>
                                        <div className="col-xxl-3 col-lg-4 col-sm-6 mb-3 mb-xxl-0 cms-date-picker ">                                            
                                            <DatePicker 
                                                className="form-control"
                                                selected={startDate} 
                                                onChange={(date) => setStartDate(date)} 
                                            />
                                        </div>
                                        <div className="col-xxl-3 col-lg-12 col-sm-6">
                                            <button className="btn btn-primary me-2" title="Click here to Search" type="button">
                                                <i className="fa-sharp fa-solid fa-filter me-1" />
                                                Filter
                                            </button>
                                            <button className="btn btn-danger light" title="Click here to remove filter" type="button">Remove Filter</button>
                                        </div>
                                    </div>                                
                                </div>                               
                            </Collapse>   
                        </div>
                        <div className="mb-4">                          
                            <Link to="/content-add" className="btn btn-primary">New Email Template</Link>
                        </div>
                        <div className="card card-collapse">                            
                            <div className="card-header">
								<h4 className="card-title">
                                    <i className="fa-solid fa-file-lines me-1 text-primary"/>
                                    Email Template
                                </h4>
								<Link to={"#"} className={`collapse-indicator ${open2 ? 'collapsed' : '' }`}
                                    onClick={() => setOpen2(!open2)}
                                >
									<i className="fa fa-angle-down"/>
								</Link>
							</div>
                            <Collapse in={open2}>                              
                                <div className="card-body">
                                    <div className="table-responsive">
                                        <div id="content_wrapper" className="dataTables_wrapper no-footer">
                                            <table className="table table-bordered table-striped">
                                                <thead>
                                                    <tr>
                                                        <th className='mw-80'>S.No</th>
                                                        <th className='mw-150'>Title</th>
                                                        <th className='mw-150'>Status</th>
                                                        <th className='mw-150'>Modified</th>
                                                        <th className="text-end mw-150">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="text-nowrap">
                                                    {deleteItem.map((item, ind)=>(
                                                        <tr key={ind}>
                                                            <td>{item.number}</td>
                                                            <td>{item.title}</td>
                                                            <td>
                                                                <div className="form-check">
                                                                    <input className="form-check-input" type="checkbox" defaultChecked />
                                                                </div>
                                                            </td>
                                                            <td>{item.date}</td>
                                                            <td className='text-end'>
                                                                <Link to={"/add-email"} className="btn btn-square btn-warning btn-sm me-1">
                                                                    <i className="fa-solid fa-pen-to-square"/>
                                                                </Link>
                                                                <Link to={"#"} className="btn btn-square btn-danger btn-sm ms-1"
                                                                    onClick={()=>handleDelete(ind)}
                                                                >
                                                                    <i className="fa-solid fa-trash"/>
                                                                </Link>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                            <div className="d-sm-flex text-center justify-content-between align-items-center mt-3">
                                                <div className="dataTables_info">
                                                    Showing {activePag.current * sort + 1} to{" "}
                                                    {data.length > (activePag.current + 1) * sort
                                                        ? (activePag.current + 1) * sort
                                                        : data.length}{" "}
                                                    of {data.length} entries
                                                </div>
                                                <div
                                                    className="dataTables_paginate paging_simple_numbers"
                                                    id="example2_paginate"
                                                >
                                                    <Link
                                                        className="paginate_button previous disabled"
                                                        to="#"
                                                        onClick={() =>
                                                            activePag.current > 0 &&
                                                            onClick(activePag.current - 1)
                                                        }
                                                    >                                                        
                                                        <i className='fa-solid fa-angle-left' />
                                                    </Link>
                                                    <span>
                                                        {paggination.map((number, i) => (
                                                        <Link
                                                            key={i}
                                                            to="#"
                                                            className={`paginate_button  ${
                                                                activePag.current === i ? "current" : ""
                                                            } `}
                                                            onClick={() => onClick(i)}
                                                        >
                                                            {number}
                                                        </Link>
                                                        ))}
                                                    </span>
                                                    <Link
                                                        className="paginate_button next"
                                                        to="#"
                                                        onClick={() =>
                                                            activePag.current + 1 < paggination.length &&
                                                            onClick(activePag.current + 1)
                                                        }
                                                    >                                                        
                                                        <i className='fa-solid fa-angle-right' />
                                                    </Link>
                                                </div>
                                            </div>                                            
                                        </div>
                                    </div>
                                </div>                                
                            </Collapse> 
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default EmailTemplate;