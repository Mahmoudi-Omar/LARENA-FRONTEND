import {useState, useRef, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {Tab, Nav} from 'react-bootstrap';

//
import PageTitle from '../../layouts/PageTitle';
import MainContent from './MainContent';
import TopMenus from './TopMenus';
import FineTuneJob from './FineTuneJob';
import Prompts from './Prompts';

const schedulerTable = [
    { modal:'lion'},
    { modal:'Tegr'},
    { modal:'Fres'},
    { modal:'Tiney'},
    { modal:'lion'},
    { modal:'Tegr'},
    { modal:'Fres'},
    { modal:'Tiney'},
    { modal:'lion'},
    { modal:'Tegr'},
    { modal:'Fres'},
    { modal:'Tiney'},
    { modal:'Tiney'},
    { modal:'lion'},
    { modal:'Tegr'},
    { modal:'Fres'},
    { modal:'Tiney'},
    
];

const numb = [3, 6, 13, 15];

const FineTuneModels = () => {
    const [data, setData] = useState(
		document.querySelectorAll("#fine-tbl_wrapper tbody tr")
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
      setData(document.querySelectorAll("#fine-tbl_wrapper tbody tr"));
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
            <PageTitle activeMenu={'Fine-tune Models'} motherMenu={'Dashboard'} />
            <div className="container-fluid">
                <div className="row">
					<div className="col-xl-12">                        
                        <MainContent  detail="This is a demo of AIKit plugin made for you to test the experience of using the plugin." 
                            subtitle={`This is a demo of AIKit plugin made for you to test the experience of using the plugin. Text & images generated in this demo are dummy. In real life, AIKit will call OpenAI API and generate relevant text and images based on your prompts. `}
                        />                            
						<TopMenus  id={6}/>
                        <Tab.Container defaultActiveKey={'Job'}>
                           <div className="card-header px-2 pt-1 pb-0 border-0">
                                <Nav as="ul" className="nav-underline mb-0 align-items-end">
                                    <Nav.Item as="li" >
                                        <Nav.Link className="border-3" eventKey="Create" type="button">Create Fine-tune Job</Nav.Link >
                                    </Nav.Item>
                                    <Nav.Item as="li" >
                                        <Nav.Link className="border-3" eventKey="Job" type="button" >Jobs<span className="badge rounded-circle text-bg-primary badge-sm ms-2">5</span></Nav.Link >
                                    </Nav.Item>								  
                                </Nav>
                                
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
                                            <div id="fine-tbl_wrapper" className="table-responsive mb-2 dataTables_wrapper">
                                                <table  id="empoloyees-tblwrapper" className="table table-sm dataTable dataTables_wrapper no-footer mb-0">
                                                    <thead className="table-light text-nowrap">
                                                        <tr>
                                                            <th className="mw-150">Model Name Suffix</th>
                                                            <th className="mw-100">Model Name</th>
                                                            <th className="mw-100">Base Model</th>
                                                            <th className="mw-150">Date created</th>
                                                            <th className="mw-100">Status</th>
                                                            <th className="mw-100 text-end">Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {schedulerTable.map((item, ind)=>(
                                                            <tr key={ind}>                                                                
                                                                <td>Write a rat story</td>
                                                                <td>{item.modal}</td>                                                                
                                                                <td>hourly</td>
                                                                <td>4:50 AM July 11, 2025</td>
                                                                <td>
                                                                {
                                                                  numb.includes(ind) ?  
                                                                  <span className="badge bg-success">Success</span>
                                                                  :
                                                                  <span className="badge bg-light text-black">Pending training data</span>
                                                                }
                                                                </td>
                                                                <td className="text-end text-nowrap">
                                                                    <Link to={"#"} className="btn btn-square btn-primary light btn-sm">
                                                                        <i className="fa fa-eye " />
                                                                    </Link>{" "}
                                                                    <Link to={"#"} className="btn btn-square btn-danger light btn-sm ms-1">
                                                                        <i className="fa-solid fa-trash-can" />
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

export default FineTuneModels;