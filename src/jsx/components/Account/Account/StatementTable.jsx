import { Fragment } from "react";
import {Nav, Tab} from 'react-bootstrap';

const weekDataTable = [
    {
        date: "Nov 01, 2025",
        id: "002445788",
        description: "Darknight transparency 36 Icons Pack",
        amount: 38.00,
        type: "success"
    },
    {
        date: "Oct 24, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: -2.60,
        type: "danger"
    },
    {
        date: "Oct 08, 2025",
        id: "002445788",
        description: "Cartoon Mobile Emoji Phone Pack",
        amount: 76.00,
        type: "success"
    },
    {
        date: "Sep 15, 2025",
        id: "002445788",
        description: "Iphone 12 Pro Mockup Mega Bundle",
        amount: 5.00,
        type: "success"
    },
    {
        date: "May 30, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: -1.30,
        type: "danger"
    },
    {
        date: "Apr 22, 2025",
        id: "002445788",
        description: "Parcel Shipping / Delivery Service App",
        amount: 204.00,
        type: "success"
    },
    {
        date: "Feb 09, 2025",
        id: "002445788",
        description: "Visual Design Illustration",
        amount: 31.00,
        type: "success"
    },
    {
        date: "Jan 17, 2025",
        id: "002445788",
        description: "Abstract Visual Pack",
        amount: 52.00,
        type: "success"
    },
    {
        date: "Jan 04, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: -0.80,
        type: "danger"
    }
];

  
const monthTable = [
    {
        date: "Nov 01, 2025",
        id: "002445788",
        description: "Darknight transparency 36 Icons Pack",
        amount: "$38.00",
        type:'success',
        action: "Download"
    },
    {
        date: "Oct 24, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: "$-2.60",
        type:'danger',
        action: "Download"
    },
    {
        date: "Sep 15, 2025",
        id: "002445788",
        description: "Iphone 12 Pro Mockup Mega Bundle",
        amount: "$5.00",
        type:'success',
        action: "Download"
    },
    {
        date: "May 30, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: "$-1.30",
        type:'danger',
        action: "Download"
    },
    {
        date: "Apr 22, 2025",
        id: "002445788",
        description: "Parcel Shipping / Delivery Service App",
        amount: "$204.00",
        type:'success',
        action: "Download"
    },
    {
        date: "Feb 09, 2025",
        id: "002445788",
        description: "Visual Design Illustration",
        amount: "$31.00",
        type:'success',
        action: "Download"
    },
    {
        date: "Jan 17, 2025",
        id: "002445788",
        description: "Abstract Visual Pack",
        amount: "$52.00",
        type:'success',
        action: "Download"
    },
    {
        date: "Jan 04, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: "$-0.80",
        type:'danger',
        action: "Download"
    }
];

const YearTable = [
    {
        date: "Sep 15, 2025",
        id: "002445788",
        description: "Iphone 12 Pro Mockup Mega Bundle",
        amount: "$5.00",
        type:'success',
        action: "Download"
    },
    {
        date: "May 30, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: "$-1.30",
        type:'danger',
        action: "Download"
    },
    {
        date: "Apr 22, 2025",
        id: "002445788",
        description: "Parcel Shipping / Delivery Service App",
        amount: "$204.00",
        type:'success',
        action: "Download"
    },
    {
        date: "Feb 09, 2025",
        id: "002445788",
        description: "Visual Design Illustration",
        amount: "$31.00",
        type:'success',
        action: "Download"
    },
    {
        date: "Jan 17, 2025",
        id: "002445788",
        description: "Abstract Visual Pack",
        amount: "$52.00",
        type:'success',
        action: "Download"
    },
    {
        date: "Jan 04, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: "$-0.80",
        type:'danger',
        action: "Download"
    }
];

const AllTable = [
    {
        date: "Jan 17, 2025",
        id: "002445788",
        description: "Abstract Visual Pack",
        amount: 52.00,
        type: "success"
    },
    {
        date: "Jan 04, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: -0.80,
        type: "danger"
    },
    {
        date: "Oct 08, 2025",
        id: "002445788",
        description: "Cartoon Mobile Emoji Phone Pack",
        amount: 76.00,
        type: "success"
    },
    {
        date: "Sep 15, 2025",
        id: "002445788",
        description: "Iphone 12 Pro Mockup Mega Bundle",
        amount: 5.00,
        type: "success"
    },
    {
        date: "May 30, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: -1.30,
        type: "danger"
    },
    {
        date: "Apr 22, 2025",
        id: "002445788",
        description: "Parcel Shipping / Delivery Service App",
        amount: 204.00,
        type: "success"
    },
    {
        date: "Feb 09, 2025",
        id: "002445788",
        description: "Visual Design Illustration",
        amount: 31.00,
        type: "success"
    },
    {
        date: "Jan 17, 2025",
        id: "002445788",
        description: "Abstract Visual Pack",
        amount: 52.00,
        type: "success"
    },
    {
        date: "Jan 04, 2025",
        id: "002445788",
        description: "Seller Fee",
        amount: -0.80,
        type: "danger"
    }
];

function StatementTable(){
    return(
        <Fragment>
            <div className="card">
                <Tab.Container defaultActiveKey={'Week'}>
                    <div className="card-header border-0 py-3 pb-0 d-block d-sm-flex">
                        <h4 className="heading mb-0">Statement</h4>                    
                        <Nav as="ul" className="nav-pills nav-pills-sm nav-pills-bg gap-2">
                            <Nav.Item as="li" className="ms-1">
                                <Nav.Link as="button" eventKey={'Week'}>Week</Nav.Link>
                            </Nav.Item>
                            <Nav.Item as="li" className="ms-1">
                                <Nav.Link as="button" eventKey={'Month'}>Month</Nav.Link>
                            </Nav.Item>
                            <Nav.Item as="li" className="ms-1">
                                <Nav.Link as="button" eventKey={'Year'}>Year</Nav.Link>
                            </Nav.Item>
                            <Nav.Item as="li" className="ms-1">
                                <Nav.Link as="button" eventKey={'All'}>All</Nav.Link>
                            </Nav.Item>
                        </Nav>
                    </div>
                    <div className="card-body">
                        <Tab.Content>
                            <Tab.Pane eventKey={'Week'}>
                                <div className="table-responsive">
                                    <table className="table table-sm table-sm-responsive mb-0 table-bottom-borderless">
                                        <thead className="table-light text-nowrap">
                                            <tr>
                                                <th className="mw-120">Date</th>
                                                <th className="mw-120">Order ID</th>
                                                <th className="mw-250">Details</th>    
                                                <th className="mw-120">Amount</th>
                                                <th className="mw-120 text-end">Invoice</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-nowrap">
                                            {weekDataTable.map((elem, index)=>(
                                                <tr key={index}>
                                                    <td>{elem.date}</td>
                                                    <td>{elem.id}</td>
                                                    <td>{elem.description}</td>
                                                    <td><span className={`text-${elem.type}`}>${elem.amount}</span></td>
                                                    <td className="text-end"><button type="button" className="btn btn-sm btn-light">Download</button></td>
                                                </tr>
                                            ))}                                            
                                        </tbody>
                                    </table>
                                </div>
                            </Tab.Pane>
                            <Tab.Pane eventKey={'Month'}>
                                <div className="table-responsive">
                                    <table className="table mb-1 table-striped-thead table-wide table-sm table-border-last-0">
                                        <thead>
                                            <tr>
                                                <th>Date</th>
                                                <th>Order ID</th>
                                                <th>Details</th>
                                                <th>Amount</th>
                                                <th className="text-end">Invoice</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {monthTable.map((data, index)=>(
                                                <tr key={index}>
                                                    <td>{data.date}</td>
                                                    <td>{data.id}</td>
                                                    <td>{data.description}</td>
                                                    <td><span className={`text-${data.type}`}>{data.amount}</span></td>
                                                    <td className="text-end"><button type="button" className="btn btn-sm btn-light">Download</button></td>
                                                </tr>
                                            ))}                                            
                                        </tbody>
                                    </table>
                                </div>
                            </Tab.Pane>
                            <Tab.Pane eventKey={'Year'} >
                                <div className="table-responsive">
                                    <table className="table mb-1 table-striped-thead table-wide table-sm table-border-last-0">
                                        <thead>
                                            <tr>
                                                <th>Date</th>
                                                <th>Order ID</th>
                                                <th>Details</th>
                                                <th>Amount</th>
                                                <th className="text-end">Invoice</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {YearTable.map((data, index)=>(
                                                <tr key={index}>
                                                    <td>{data.date}</td>
                                                    <td>{data.id}</td>
                                                    <td>{data.description}</td>
                                                    <td><span className={`text-${data.type}`}>{data.amount}</span></td>
                                                    <td className="text-end"><button type="button" className="btn btn-sm btn-light">Download</button></td>
                                                </tr>
                                            ))}   
                                            
                                        </tbody>
                                    </table>
                                </div>
                            </Tab.Pane>
                            <Tab.Pane eventKey={'All'}>
                                <div className="table-responsive">
                                    <table className="table mb-1 table-striped-thead table-wide table-sm table-border-last-0">
                                        <thead>
                                            <tr>
                                                <th>Date</th>
                                                <th>Order ID</th>
                                                <th>Details</th>
                                                <th>Amount</th>
                                                <th className="text-end">Invoice</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {AllTable.map((data, index)=>(
                                                <tr key={index}>
                                                    <td>{data.date}</td>
                                                    <td>{data.id}</td>
                                                    <td>{data.description}</td>
                                                    <td><span className={`text-${data.type}`}>{data.amount}</span></td>
                                                    <td className="text-end"><button type="button" className="btn btn-sm btn-light">Download</button></td>
                                                </tr>
                                            ))}  
                                        </tbody>
                                    </table>
                                </div>
                            </Tab.Pane>
                        </Tab.Content>
                    </div>
                </Tab.Container>
            </div>
        </Fragment>
    )
}
export default StatementTable;