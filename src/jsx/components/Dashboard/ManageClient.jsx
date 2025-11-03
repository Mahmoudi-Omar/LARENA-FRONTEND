import {useState, useRef, useEffect} from 'react';
import {Link} from 'react-router-dom';
import { CSVLink } from 'react-csv';
import { IMAGES } from '../../constant/theme';
import PageTitle from '../../layouts/PageTitle';

const tableData = [
    {image: IMAGES.smallavatar3, name: 'John Antony', designation: 'Web Designer', username: 'john.antony',  contact: '+91 123 456 7890', gender: 'Male', location : 'USA', status: 'Active'},
    {image: IMAGES.smallavatar1, name: 'Ricky Antony', designation: 'Manager', username: 'ricky.antony',  contact: '+91 123 456 7890', gender: 'Female', location : 'UK', status: 'Inactive'},
    {image: IMAGES.smallavatar2, name: 'John Antony', designation: 'Web Designer', username: 'john.antony',  contact: '+91 123 456 7890', gender: 'Male', location : 'USA', status: 'Active'},
    {image: IMAGES.smallavatar1, name: 'Ricky Antony', designation: 'Manager', username: 'ricky.antony',  contact: '+91 123 456 7890', gender: 'Female', location : 'UK', status: 'Inactive'},
    {image: IMAGES.smallavatar5, name: 'John Antony', designation: 'Web Designer', username: 'john.antony',  contact: '+91 123 456 7890', gender: 'Male', location : 'USA', status: 'Active'},
    {image: IMAGES.smallavatar1, name: 'Ricky Antony', designation: 'Manager', username: 'ricky.antony',  contact: '+91 123 456 7890', gender: 'Female', location : 'UK', status: 'Inactive'},
    {image: IMAGES.smallavatar3, name: 'John Antony', designation: 'Web Designer', username: 'john.antony',  contact: '+91 123 456 7890', gender: 'Male', location : 'USA', status: 'Active'},
    {image: IMAGES.smallavatar6, name: 'Ricky Antony', designation: 'Manager', username: 'ricky.antony',  contact: '+91 123 456 7890', gender: 'Female', location : 'UK', status: 'Inactive'},
    {image: IMAGES.smallavatar3, name: 'John Antony', designation: 'Web Designer', username: 'john.antony',  contact: '+91 123 456 7890', gender: 'Male', location : 'USA', status: 'Active'},
    {image: IMAGES.smallavatar1, name: 'Ricky Antony', designation: 'Manager', username: 'ricky.antony',  contact: '+91 123 456 7890', gender: 'Female', location : 'UK', status: 'Inactive'},
    {image: IMAGES.smallavatar3, name: 'John Antony', designation: 'Web Designer', username: 'john.antony',  contact: '+91 123 456 7890', gender: 'Male', location : 'USA', status: 'Active'},
    {image: IMAGES.smallavatar1, name: 'Ricky Antony', designation: 'Manager', username: 'ricky.antony',  contact: '+91 123 456 7890', gender: 'Female', location : 'UK', status: 'Inactive'},
   
]

const headers = [
    { label: "Name", key: "name" },
    { label: "Designation", key: "designation" },
    { label: "User Name", key: "username" },
    { label: "Contact", key: "contact" },
    { label: "Gender", key: "gender" },
    { label: "Location", key: "location" },
    { label: "Status", key: "status" },
];

const csvlink = {
    headers : headers,
    data : tableData,
    filename: "csvfile.csv"
}

const ManageClient = () => {
    const [data, setData] = useState(
		document.querySelectorAll("#manage-tblwrapper tbody tr")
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
      setData(document.querySelectorAll("#manage-tblwrapper tbody tr"));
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
    return (
        <>            
            <PageTitle motherMenu={"Dashboard"} activeMenu={"Manage Client"} />
            <div className='container-fluid'>
                <div className='row'>
                    <div className="col-xl-3">
						<div className="card h-auto">
							<div className="card-header py-3">
								<h4 className="card-title mb-0"><i className="fa-sharp fa-solid fa-filter me-1 text-primary"></i> Filter</h4>
							</div>
							<div className="card-body d-block">
								<form className="row align-items-end">
									<div className="col-12 col-sm-6 col-md-4 col-xl-12 mb-3">
										<label className="form-label">Search</label>
										<input type="text" className="form-control" id="searchFilter" />
									</div>
									<div className="col-12 col-sm-6 col-md-4 col-xl-12 mb-3">
										<label className="form-label">Gender</label>
										<select id="genderFilter" className="selectpicker form-select">
											<option value="">All</option>
											<option value="Male">Male</option>
											<option value="Female">Female</option>
										</select>
									</div>
									<div className="col-12 col-sm-6 col-md-4 col-xl-12 mb-3">
										<label className="form-label">Status</label>
										<select id="statusFilter" className="selectpicker form-select">
											<option value="">All</option>
											<option value="Active">Active</option>
											<option value="Inactive">Inactive</option>
											<option value="Pending">Pending</option>
										</select>
									</div>
									<div className="col-12 col-sm-6 col-md-4 col-xl-12 mb-3">
										<label className="form-label">Location</label>
										<select id="locationFilter" className="selectpicker form-select">
											<option value="">All</option>
											<option value="USA">USA</option>
											<option value="Uk">Uk</option>
										</select>
									</div>
									<div className="col-12 col-sm-6 col-md-4 col-xl-12 mb-3">
										<div className="row g-3">
											<div className="col">
												<button id="applyFilter" className="btn btn-primary w-100" type="button">Apply</button>
											</div>
											<div className="col">
												<button id="resetFilter" className="btn btn-danger light w-100" type="button">Reset</button>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
                    <div className="col-xl-9">
                        <div className="card">                            
                            <div className="card-header border-0">
                                <h4 className="card-title">Manage Client</h4>
                                <div>
                                    <CSVLink {...csvlink} className="btn btn-primary light btn-sm">
                                        <i className="fa-solid fa-file-excel" /> {" "} 
                                        Export Report
                                    </CSVLink> 
                                </div>							
                            </div>
                            <div className="card-body table-card-body px-0 pt-0 pb-2">
                                <div className="table-responsive"> 
                                    <div id="manage-tblwrapper" className="dataTables_wrapper no-footer">
                                        <table id="reports-tbl" className="table ItemsCheckboxSec dataTable">
                                            <thead className="table-light">
                                                <tr>
                                                    <th className="mw-200">Name</th>
                                                    <th className="mw-100">User Name</th>
                                                    <th className="mw-150">Contact</th>
                                                    <th className="mw-100">Gender</th>
                                                    <th className="mw-100">Location</th>
                                                    <th className="mw-100">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {tableData.map((item, index)=>(
                                                    <tr key={index}>
                                                        <td>
                                                            <div className="d-flex">
                                                                <img src={item.image} className="avatar avatar-sm me-2" alt="" />
                                                                <div className="clearfix">
                                                                    <h6 className="mb-0">{item.name}</h6>
                                                                    <small>{item.designation}</small>	
                                                                </div>	
                                                            </div>
                                                        </td>
                                                        <td><span className="text-primary">{item.username}</span></td>
                                                        <td><span>{item.contact}</span></td>
                                                        <td><span>{item.gender}</span></td>	
                                                        <td><span>{item.location}</span></td>
                                                        <td>
                                                            <span className={`badge light ${item.status === "Active"  ? 'badge-success': 'badge-danger'}`}>{item.status}</span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        <div className="d-sm-flex text-center justify-content-between align-items-center">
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
                                                    to="/manage-client"
                                                    onClick={() =>
                                                    activePag.current > 0 &&
                                                        onClick(activePag.current - 1)
                                                    }
                                                >
                                                    <i className="fa-solid fa-angle-left" />
                                                </Link>
                                                <span>
                                                    {paggination.map((number, i) => (
                                                    <Link
                                                        key={i}
                                                        to="/manage-client"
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
                                                    to="/manage-client"
                                                    onClick={() =>
                                                    activePag.current + 1 < paggination.length &&
                                                    onClick(activePag.current + 1)
                                                    }
                                                >
                                                    <i className="fa-solid fa-angle-right" />
                                                </Link>
                                            </div>
                                        </div> 
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ManageClient;