import { Fragment, useState } from "react";
import PageTitle from "../../layouts/PageTitle";
import AccountDefaultCard from "./Account/AccountDefaultCard";
import { Link } from "react-router-dom";
import { Dropdown } from "react-bootstrap";
import LogsTable from "./Account/LogsTable";

const logsTable = [
    {
        status: "OK",
        statusClass: "success",
        action: "POST/project/Jobick/5482344/not_found",
        dateTime: "20 June 2025, 2:40 PM"
    },
    {
        status: "ERROR",
        statusClass: "danger",
        action: "POST/project/Jobick/5482344/invalid",
        dateTime: "25 Jul 2025, 5:30 PM"
    },
    {
        status: "ERROR",
        statusClass: "danger",
        action: "POST/project/Jobick/5482344/payment",
        dateTime: "20 June 2025, 2:40 PM"
    },
    {
        status: "OK",
        statusClass: "success",
        action: "POST/project/Jobick/5482344/not_found",
        dateTime: "21 Feb 2025, 2:40 PM"
    },
    {
        status: "OK",
        statusClass: "success",
        action: "POST/project/Jobick/5482344/not_found",
        dateTime: "25 Jul 2025, 5:30 PM"
    },
    {
        status: "ERROR",
        statusClass: "danger",
        action: "POST/project/Jobick/5482344/not_found",
        dateTime: "20 June 2025, 2:40 PM"
    },
    {
        status: "OK",
        statusClass: "success",
        action: "POST/project/Jobick/5482344/payment",
        dateTime: "20 June 2025, 2:40 PM"
    }
];



function AccountLogs(){
    const [selectValue, setSelectValue] = useState('All Time');
    return(
        <Fragment>
            <PageTitle activeMenu={'Logs'} motherMenu={'Dashboard'} />
            <div className="container-fluid">
                <div className="card">
                    <AccountDefaultCard activePage={'logs'} />
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        <div className="col-xl-6">
                            <div className="card">
                                <div className="card-header border-0 align-items-center">
                                    <h4 className="card-title">Logs</h4>
                                    <div className="d-flex align-items-center">                                    
                                        <div className="clearfix">
                                            <Dropdown className="dropdown-sm">
                                                <Dropdown.Toggle as="button" className="btn btn-sm btn-primary border tp-btn-light  d-flex align-items-center i-false" >
                                                    {selectValue}
                                                    <i className="fas fa-angle-down text-primary ms-1" />
                                                </Dropdown.Toggle>
                                                <Dropdown.Menu className="dropdown-menu dropdown-menu-end mt-1" align="end">
                                                    <Dropdown.Item className=" text-primary" onClick={() => setSelectValue("All Time")}>
                                                        All Time
                                                    </Dropdown.Item>
                                                    <Dropdown.Item  onClick={() => setSelectValue("Week")}>
                                                        Week
                                                    </Dropdown.Item>
                                                    <Dropdown.Item  onClick={() => setSelectValue("Month")}>
                                                        Month
                                                    </Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                        <div className="clearfix">
                                            <button className="btn btn-sm btn-primary ms-2">View All</button>
                                        </div>
                                    </div>	
                                </div>
                                <div className="card-body table-card-body p-0">
                                    <div className="table-responsive">
                                        <table className="table table-sm mb-0 table-bottom-borderless">
                                            <thead className="table-light">
                                                <tr>
                                                    <th>Status</th>
                                                    <th>URL</th>
                                                    <th className="text-end mw-200">Time</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {logsTable.map((item, index)=>(
                                                    <tr key={index}>
                                                        <td><span className={`badge badge-sm light badge-${item.statusClass}`}>{item.status}</span></td>
                                                        <td><Link to={"#"} className="text-primary">{item.action}</Link></td>
                                                        <td className="text-end">{item.dateTime}</td>
                                                    </tr>
                                                ))}                                            
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <div className="card">
                                <div className="card-header border-0 py-3 pb-0">
                                    <h4 className="heading mb-0">Login Sessions</h4>
                                    <div id="tableLogsExcelBTN"></div>
                                </div>
                                <div className="card-body p-3 pb-0">
                                    <div className="table-responsive">
                                        <LogsTable />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
export default AccountLogs;