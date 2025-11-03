import {useState, useRef, useEffect} from 'react';
import {Link} from 'react-router-dom';
import Select from 'react-select';
import DatePicker from "react-datepicker";
import Collapse from 'react-bootstrap/Collapse';
import PageTitle from '../../layouts/PageTitle';

const options = [
    { value: '1', label: 'Published' },
    { value: '2', label: 'Draft' },
    { value: '3', label: 'Trash' },
    { value: '4', label: 'Private' },
    { value: '5', label: 'Pending' }
]

const tableData = [
    {number:"1", title:"Privacy Policy"},
    {number:"2", title:"Contact Us"},
    {number:"3", title:"Price"},
    {number:"4", title:"Blog"},
    {number:"5", title:"Faq"},
    {number:"6", title:"About us"},
    {number:"7", title:"Portfolio"},
    {number:"8", title:"Schedule"},
    {number:"9", title:"Under Maintenance"},
    {number:"10", title:"Comming Soon"},
    {number:"11", title:"Faq"},
    {number:"12", title:"About us"},
    {number:"13", title:"Portfolio"},
];

const Content = () =>{
    const [open, setOpen] = useState(true);
    const [open2, setOpen2] = useState(true);

    const [data, setData] = useState(
		document.querySelectorAll("#content_wrapper tbody tr")
	);
	const sort = 8;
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
      setData(document.querySelectorAll("#content_wrapper tbody tr"));
      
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

    const [deleteItem, setDeleteItem] = useState(tableData);
    const handleDelete = ind => {
        setDeleteItem(oldValues => {
          return oldValues.filter((_, i) => i !== ind)
        })
    }


    const [startDate, setStartDate] = useState(new Date());
    return(
        <>
            <PageTitle activeMenu={"Content"} motherMenu={"Dashboard"} />
            <div className='container-fluid'>
                <div className="row">
                    <div className="col-xl-12">
                        <div className="card card-collapse">                            
                            <div className="card-header">
								<h4 className="card-title"><i className="fa-sharp fa-solid fa-filter me-1 text-primary"/> Filter</h4>
								<Link to={"#"} className={`collapse-indicator ${open ? '' : 'collapsed' }`}
                                    onClick={() => setOpen(!open)}
                                >
									<i className="fa fa-angle-down"/>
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
                                                options={options} 
                                                className="custom-react-select"
                                            />
                                        </div>
                                        <div className="col-xxl-3 col-lg-4 col-sm-6 mb-3 mb-xxl-0 cms-date-picker">                                            
                                            <DatePicker 
                                                className="form-control"
                                                selected={startDate} 
                                                onChange={(date) => setStartDate(date)} 
                                            />
                                        </div>
                                        <div className="col-xxl-3 col-lg-12 col-sm-6">
                                            <button className="btn btn-primary me-2" type="button">
                                                <i className="fa-sharp fa-solid fa-filter"/> Filter
                                            </button>
                                            <button className="btn btn-danger light" type="button">Remove Filter</button>
                                        </div> 
                                    </div>                                
                                </div>
                                
                            </Collapse>   
                        </div>
                        <div className="mb-4">
                            <Link to={"/add-content"} className="btn btn-primary">Add Content</Link>
                        </div>
                        <div className="card card-collapse">                           
                            <div className="card-header">
								<h4 className="card-title"><i className="fa-solid fa-file-lines me-1 text-primary"/> Contact List</h4>
								<Link to={"#"} className={`collapse-indicator ${open2 ? '' : 'collapsed' }`}
                                    onClick={() => setOpen2(!open2)}
                                >
									<i className="fa fa-angle-down" />
								</Link>
							</div>
                            <Collapse in={open2}>                                
                                <div className="card-body">
                                    <div className="table-responsive">
                                        <div id="content_wrapper" className="dataTables_wrapper no-footer">
                                            <table className="table table-bordered table-striped table-condensed">
                                                <thead>
                                                    <tr>
                                                        <th className="mw-80">S.No</th>
                                                        <th className='mw-150'>Title</th>
                                                        <th className='mw-150'>Status</th>
                                                        <th className='mw-150'>Modified</th>
                                                        <th className="mw-150 text-end">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="text-nowrap">
                                                    {deleteItem.map((item, ind)=>(
                                                        <tr key={ind}>
                                                            <td>{item.number}</td>
                                                            <td>{item.title}</td>
                                                            <td>Published</td>
                                                            <td>18 June, 2025</td>
                                                            <td className='text-end'>
                                                                <Link to={"/add-content"} className="btn btn-square btn-warning btn-sm me-1">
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
                                                        to="/content"
                                                        onClick={() =>
                                                        activePag.current > 0 &&
                                                            onClick(activePag.current - 1)
                                                        }
                                                    >
                                                        <i className="fa fa-angle-double-left" />
                                                    </Link>
                                                    <span>
                                                        {paggination.map((number, i) => (
                                                        <Link
                                                            key={i}
                                                            to="/content"
                                                            className={`paginate_button  ${
                                                                activePag.current === i ? "current" : ""
                                                            } `}
                                                            onClick={() => onClick(i)}
                                                        >
                                                            {number}
                                                        </Link>
                                                        ))}
                                                    </span>
                                                    <Link className="paginate_button next" to="/content" 
                                                            onClick={() => activePag.current + 1 < paggination.length &&
                                                            onClick(activePag.current + 1)
                                                        }
                                                    >
                                                        <i className="fa fa-angle-double-right" />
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
export default Content;