import {useState, useRef, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {Tab, Nav} from 'react-bootstrap';

import PageTitle from '../../layouts/PageTitle';
import TopMenus from './TopMenus';
import MainContent from './MainContent';
import Prompts from './Prompts';
import FineTuneJob from './FineTuneJob';


const schedulerTable = [
    { keyword:'lion'},
    { keyword:'Tegr'},
    { keyword:'Fres'},
    { keyword:'Tiney'},
    { keyword:'lion'},
    { keyword:'Tegr'},
    { keyword:'Fres'},
    { keyword:'Tiney'},
    { keyword:'lion'},
    { keyword:'Tegr'},
    { keyword:'Fres'},
    { keyword:'Tiney'},
    { keyword:'Tegr'},
    { keyword:'Fres'},
    { keyword:'Tiney'},
    { keyword:'lion'},
    { keyword:'Tegr'},
    { keyword:'Fres'},
];

const numb = [1,2,3];

const Repurpose = () => {
    const [data, setData] = useState(
		document.querySelectorAll("#employee-tbl_wrapper tbody tr")
	);
	const sort = 10;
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
      setData(document.querySelectorAll("#employee-tbl_wrapper tbody tr"));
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
            <PageTitle activeMenu={'Repurpose'} motherMenu={'Dashboard'} />
            <div className="container-fluid">
                <div className="row">
					<div className="col-xl-12">                        
                        <MainContent  detail="This is a demo of AIKit plugin made for you to test the experience of using the plugin. " 
                            subtitle="AIKit Auto Writer is a tool helps you write drafts quickly, but please review and edit before publishing for best results. This is not a substitute for human editing, but a drafting aid. Happy writing!"
                        />
						<TopMenus  id={3}/>

                        <Tab.Container defaultActiveKey={'Create'}>
                            <div className="card h-auto">
                                <div className="card-header px-2 pt-1 pb-0 border-0">
                                    <Nav as="ul" className="nav nav-underline mb-0 align-items-en">
                                        <Nav.Item as="li" >
                                            <Nav.Link className="border-3" eventKey="Create" type="button">Create Fine-tune Job</Nav.Link >
                                        </Nav.Item>
                                        <Nav.Item as="li" >
                                            <Nav.Link className="border-3" eventKey="Job" type="button" >Jobs<span className="badge rounded-circle text-bg-primary badge-sm ms-2">5</span></Nav.Link >
                                        </Nav.Item>								  
                                    </Nav>
                                </div>
                            </div>
                            <Tab.Content>
                                <Tab.Pane eventKey={'Create'}>
                                    <div className="row">
                                        <div className="col-xl-4">
                                            <FineTuneJob />
                                        </div>
                                        <div className="col-xl-8">
                                            <Prompts />
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey={'Job'}>
                                    <div className="card">
                                        <div className="card-body p-0 table-card-body">                                           
                                            <div id="employee-tbl_wrapper" className="table-responsive dataTables_wrapper mb-2">								
                                                <table  id="empoloyees-tblwrapper" className="table table-sm dataTable dataTables_wrapper no-footer mb-0 ">
                                                    <thead className="table-light text-nowrap">
                                                        <tr>
                                                            <th className="mw-250">URL</th>
                                                            <th className="mw-100">Job Type</th>
                                                            <th className="mw-100">Keywords</th>
                                                            <th className="mw-100">Done</th>
                                                            <th className="mw-100">Had errors</th>
                                                            <th className="mw-150">Date created</th>
                                                            <th className="mw-100 text-end">Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {schedulerTable.map((item, ind)=>(
                                                            <tr key={ind}>
                                                                <td>
                                                                    <Link to={"#"}>
                                                                        www.example.com/articles/harvard-admissions-court-case
                                                                    </Link>
                                                                </td>
                                                                <td>
                                                                    URL
                                                                </td>
                                                                
                                                                <td>-</td>
                                                                <td>
                                                                    {
                                                                        numb.includes(ind) ?  
                                                                            <span className="badge bg-success">Yes</span>
                                                                        :
                                                                            <span className="badge bg-light text-black">No</span>
                                                                    }
                                                                </td>
                                                                <td><span className="badge bg-light text-black">No</span></td>
                                                                <td>5:50 am July 11, 2023</td>
                                                                <td className="text-end text-nowrap">
                                                                    <Link to={"#"} className="btn btn-square btn-primary light btn-sm">
                                                                        <i className="fa fa-eye"/>
                                                                    </Link>{" "}
                                                                    <Link to={"#"} className="btn btn-square btn-danger light btn-sm ms-1">
                                                                        <i className="fa-regular fa-trash-can" />
                                                                    </Link>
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
                                                            to="#"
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
                                                            <i className="fa-solid fa-angle-right" />
                                                        </Link>
                                                    </div>
                                                </div> 
                                            </div>
                                        </div>
                                    </div>
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </div>
                </div>
            </div>

        </>
    );
};

export default Repurpose;