import { Dropdown } from "react-bootstrap";
import { IMAGES } from "../../../constant/theme";

const tableData = [
    {
        name: "James Carter",
        avatar: IMAGES.smallavatar1,
        product: "Smart LED TV",
        date: "24 May 2024",
        status: "Completed",
        statusColor: "success",
        checked: true,
    },
    {
        name: "Michael Thompson",
        avatar: IMAGES.smallavatar2,
        product: "Portable Power Bank",
        date: "23 May 2024",
        status: "In Process",
        statusColor: "primary",
        checked: false,
    },
    {
        name: "Daniel Rivera",
        avatar: IMAGES.smallavatar3,
        product: "Bluetooth Smartwatch",
        date: "22 May 2024",
        status: "On Hold",
        statusColor: "danger",
        checked: false,
    },
    {
        name: "Robert Bennett",
        avatar: IMAGES.smallavatar4,
        product: "Wireless Charging Pad",
        date: "21 May 2024",
        status: "Completed",
        statusColor: "success",
        checked: false,
    },
    {
        name: "Anthony Wallace",
        avatar: IMAGES.smallavatar5,
        product: "Noise Cancelling Earbuds",
        date: "20 May 2024",
        status: "On Hold",
        statusColor: "danger",
        checked: false,
    },
    {
        name: "Noah Bennett",
        avatar: IMAGES.smallavatar6,
        product: "Digital DSLR Camera",
        date: "19 May 2024",
        status: "Completed",
        statusColor: "success",
        checked: true,
    },
    {
        name: "Ethan Carter",
        avatar: IMAGES.smallavatar7,
        product: "Smart Home Speaker",
        date: "18 May 2024",
        status: "In Process",
        statusColor: "primary",
        checked: false,
    },
];

const CustomerTransactionTable = () =>{
    return(
        <table className="table table-sm table-row-rounded table-borderless table-sm-responsive text-nowrap mb-2">
            <thead>
                <tr className="text-nowrap">
                    <th className="sorting-disabled">
                        <div className="form-check custom-checkbox ms-0 mb-0">
                            <input type="checkbox" className="form-check-input check-all" aria-label="Projects checkbox" required />
                        </div>
                    </th>
                    <th>Customer</th>
                    <th>Item</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th className="text-end">Action</th>
                </tr>
            </thead>
            <tbody>
                {tableData.map((item, index)=>(
                    <tr key={index}>
                        <td>
                            <div className="form-check custom-checkbox">
                                {item.checked ?
                                    <input type="checkbox" className="form-check-input check-input" required  defaultChecked/>
                                    :
                                    <input type="checkbox" className="form-check-input check-input" required  />
                                }
                            </div>
                        </td>
                        <td>
                            <div className="d-flex align-items-center">
                                <img src={item.avatar} className="avatar avatar-xs" alt="" />
                                <p className="mb-0 ms-2">{item.name}</p>	
                            </div>
                        </td>
                        <td>{item.product}</td>
                        <td>{item.date}</td>
                        <td>
                            <span className={`badge light badge-${item.statusColor}`}>{item.status}</span>
                        </td>
                        <td>
                            <div className="d-flex gap-1 justify-content-end">
                                <div className="btn btn-square btn-sm btn-primary tp-btn-light">
                                    <i className="fi fi-rr-eye fs-5" />
                                </div>
                                <div className="btn btn-square btn-sm btn-danger tp-btn-light">
                                    <i className="fi fi-rr-trash fs-5" />
                                </div>
                                <Dropdown>
                                    <Dropdown.Toggle className="btn btn-square btn-sm btn-secondary tp-btn-light i-false" type="button">
                                        <i className="fi fi-rr-menu-dots fs-5"/>
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu className="dropdown-menu-end" align="end">
                                        <Dropdown.Item to="#">Completed</Dropdown.Item>
                                        <Dropdown.Item to="#">Processing</Dropdown.Item>
                                        <Dropdown.Item to="#">On Hold</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>														
                            </div>
                        </td>
                    </tr>
                ))}
              
            </tbody>
        </table>
    )
}
export default CustomerTransactionTable;