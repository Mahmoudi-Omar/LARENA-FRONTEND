import { Fragment } from "react";
import { Tab, Nav } from "react-bootstrap";

const tabtype = [
    {datatype:"Week"},
    {datatype:"Month"},
    {datatype:"Year"},
    {datatype:"All"},
];

const WeekTableData = [
    {
        id: "678935899",
        name: "Marcus Harris",
        date: "Nov 24, 2024",
        percentage: "26%",
        amount: "$620.00",
        status: "success"
    },
    {
        id: "578433345",
        name: "Maria Garcia",
        date: "Aug 10, 2024",
        percentage: "35%",
        amount: "$1,200.00",
        status: "success"
    },
    {
        id: "678935899",
        name: "Robert Smith",
        date: "May 06, 2024",
        percentage: "35%",
        amount: "$940.00",
        status: "success"
    },
    {
        id: "098669322",
        name: "Williams Brown",
        date: "Apr 30, 2024",
        percentage: "18%",
        amount: "$200.00",
        status: "success"
    },
    {
        id: "245899092",
        name: "Paul Johnson",
        date: "Feb 29, 2024",
        percentage: "21%",
        amount: "$380.00",
        status: "success"
    },
    {
        id: "505432578",
        name: "Sarah Jones",
        date: "Jan 08, 2024",
        percentage: "47%",
        amount: "$2,050.00",
        status: "success"
    },
    {
        id: "256899235",
        name: "Juan Carlos",
        date: "Jan 02, 2024",
        percentage: "35%",
        amount: "$820.00",
        status: "success"
    }
];

function ReferralsTable(){
    return(
        <Fragment>
            <div className="card overflow-hidden h-auto">
                <Tab.Container defaultActiveKey={'All'}>
                    <div className="card-header border-0 flex-wrap gap-2">
                        <h4 className="card-title">Referred Users</h4>
                        <Nav as="ul" className="nav-pills nav-pills-sm nav-pills-bg gap-2">
                            <Nav.Item as="li" className="nav-item ms-1">
                                <Nav.Link as="button" className="nav-link" eventKey={'Week'}>Week</Nav.Link>
                            </Nav.Item>
                            <Nav.Item as="li" className="nav-item ms-1">
                                <Nav.Link as="button" className="nav-link" eventKey={'Month'}>Month</Nav.Link>
                            </Nav.Item>
                            <Nav.Item as="li" className="nav-item ms-1">
                                <Nav.Link as="button" className="nav-link" eventKey={'Year'}>Year</Nav.Link>
                            </Nav.Item>
                            <Nav.Item as="li" className="nav-item ms-1">
                                <Nav.Link as="button" className="nav-link" eventKey={'All'}>All</Nav.Link>
                            </Nav.Item>
                        </Nav>
                    </div>
                    <div className="card-body table-card-body px-0 pt-0 pb-2">
                        <Tab.Content>
                            {tabtype.map((type, ind)=>(
                                <Tab.Pane eventKey={type.datatype} key={ind}>
                                    <div className="table-responsive">
                                        <table className="table table-sm table-sm-responsive table-bottom-borderless mb-0">
                                            <thead className="table-light text-nowrap">
                                                <tr>
                                                    <th className="mw-120">Order ID</th>
                                                    <th className="mw-120">User</th>
                                                    <th className="mw-120">Date</th>
                                                    <th className="mw-100">Bonus</th>
                                                    <th className="mw-100 text-end">Profit</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {WeekTableData.map((item, ind)=>(
                                                    <tr key={ind}>
                                                        <td>{item.id}</td>
                                                        <td>{item.name}</td>
                                                        <td>{item.date}</td>
                                                        <td>{item.percentage}</td>
                                                        <td className="text-end"><span className={`text-${item.status}`}>{item.amount}</span></td>
                                                    </tr>
                                                ))}                                            
                                            </tbody>
                                        </table>
                                    </div>
                                </Tab.Pane>
                            ))}                          
                        </Tab.Content>								
                    </div>
                </Tab.Container>
            </div>
        </Fragment>
    )
}

export default ReferralsTable;