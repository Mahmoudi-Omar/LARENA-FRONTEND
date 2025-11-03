import {useState, useRef, useEffect} from 'react';
import {Link} from 'react-router-dom';
import Select from 'react-select';
import Collapse from 'react-bootstrap/Collapse';
import DatePicker from "react-datepicker";

import PageTitle from '../../layouts/PageTitle';

const options = [
    { value: '2', label: 'Published' },
    { value: '3', label: 'Draft' },
    { value: '4', label: 'Trash' },
    { value: '5', label: 'Private' },
    { value: '6', label: 'Pending' }
]


const tableData = [
    {number:"1", title:"Title of first blog post entry"},
    {number:"2", title:"Why Go For A VFX Course?"},
    {number:"3", title:"Reasons To Choose Animation Courses"},
    {number:"4", title:"Blue Screen Vs. Green Screen For VFX"},
    {number:"5", title:"All About Animation"},
];

const Blog = () =>{
    const [open, setOpen] = useState(true);
    const [open2, setOpen2] = useState(true);
    const [data, setData] = useState(
		document.querySelectorAll("#blog_wrapper tbody tr")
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
      setData(document.querySelectorAll("#blog_wrapper tbody tr"));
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

    const [startDate, setStartDate] = useState(new Date());
    return(
        <>
            <PageTitle  activeMenu="Blog" motherMenu="Dashboard" />
            <div className='container-fluid'>
                <div className="row">
                    <div className="col-xl-12">
                        <div className="card card-collapse">                           
                            <div className="card-header">
								<h4 className="card-title"><i className="fa-sharp fa-solid fa-filter me-1 text-primary"/> Filter</h4>
								<Link to={"#"} className={`collapse-indicator ${open ? 'collapsed' : '' }`} 
                                    onClick={() => setOpen(!open)}
                                >
									<i className="fa fa-angle-down"/>
								</Link>
							</div>
                            <Collapse in={open}>                                
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-xxl-3 col-lg-4 col-sm-6 mb-3 mb-xxl-0">
                                            <input type="text" className="form-control mb-3 mb-xl-0" id="exampleFormControlInput1" placeholder="Title" />
                                        </div>
                                        <div className="col-xxl-3 col-lg-4 col-sm-6 mb-3 mb-xxl-0">                                           
                                            <Select 
                                                isSearchable= {false}                                                
                                                options={options} className="custom-react-select"
                                            />
                                        </div>
                                        <div className="col-xxl-3 col-lg-4 col-sm-6 mb-3 mb-xxl-0 cms-date-picker">                                            
                                            <div className='mb-xl-0 mb-3'>
                                                <DatePicker 
                                                    className="form-control"
                                                    selected={startDate} 
                                                    onChange={(date) => setStartDate(date)} 
                                                />
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-lg-12 col-sm-6">
                                            <button className="btn btn-primary me-2" title="Click here to Search" type="button">
												<i className="fa-sharp fa-solid fa-filter"></i>Filter
											</button>
											<button className="btn btn-danger light" title="Click here to remove filter" type="button">Remove Filter</button>
                                        </div>
                                    </div>
                                    
                                </div>
                                
                            </Collapse>   
                        </div>
                        <div className="mb-4">
                            <ul className="d-flex align-items-center flex-wrap">
                                <li><Link to={"/add-blog"} className="btn btn-primary ">Add Blog</Link></li>
                                <li><Link to={"/blog-category"} className="btn btn-primary mx-1">Blog Category</Link></li>
                                <li><Link to={"/blog-category"} className="btn btn-primary mt-sm-0 mt-1">Add Blog Category</Link></li>
                            </ul>
                        </div>
                        <div className="card card-collapse">                            
                            <div className="card-header">
								<h4 className="card-title"><i className="fa-solid fa-file-lines me-1 text-primary"></i>Blogs lists</h4>
								<Link to={"#"} className={`collapse-indicator ${open2 ? 'collapse' : 'expand' }`}
                                    onClick={() => setOpen2(!open2)}
                                >
									<i className="fa fa-angle-down"/>
								</Link>
							</div>
                            <Collapse in={open2}>                                
                                <div className="card-body">
                                    <div className="table-responsive">
                                        <div id="blog_wrapper" className="dataTables_wrapper no-footer">
                                            <table className="table table-bordered table-striped">
                                                <thead>
                                                    <tr>
                                                        <th className='mw-80'>S.No</th>
                                                        <th className='mw-150'>Title</th>
                                                        <th className='mw-150'>Status</th>
                                                        <th className='mw-150'>Modified</th>
                                                        <th className='mw-150 text-end'>Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="text-nowrap">
                                                    {tableData.map((item, ind)=>(
                                                        <tr key={ind}>
                                                            <td>{item.number}</td>
                                                            <td>{item.title}</td>
                                                            <td>Published</td>
                                                            <td>18 May, 2025</td>
                                                            <td className='text-end'>
                                                                <Link to={"/blog-category"} className="btn btn-square btn-warning btn-sm me-1">
                                                                    <i className="fa-solid fa-pen-to-square"/>
                                                                </Link>
                                                                <Link to={"#"} className="btn btn-square btn-danger btn-sm ms-1">
                                                                    <i className="fa-solid fa-trash" />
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
                                                        to="/blog"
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
export default Blog;