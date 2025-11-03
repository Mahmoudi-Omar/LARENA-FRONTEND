import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { CSVLink } from "react-csv";
import { Dropdown } from "react-bootstrap";
import { IMAGES } from "../../constant/theme";
import InviteCustomer from "../../constant/ModalList";
import EmployeeOffcanvas from "../../constant/EmployeeOffcanvas";
import PageTitle from "../../layouts/PageTitle";
import axios from "axios";
import membersApi from "../../../api/membersApi";
import { filterMembers } from "../../../utils/filters/membersFilter";
const Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSport, setSelectedSport] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const fetchMembers = async () => {
    try {
      const { data } = await membersApi.getAll();
      setMembers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const filteredMembers = filterMembers(
    members,
    searchTerm,
    selectedSport,
    selectedStatus
  );

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedSport("");
    setSelectedStatus("");
  };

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

  const invite = useRef();
  const employe = useRef();
  return (
    <>
      <PageTitle motherMenu={"Dashboard"} activeMenu={"Members"} />
      <div className="container-fluid">
        <div className="row">
          <div className="col-xl-12">
            <div className="card">
              <div className="card-header py-3 d-sm-flex d-block align-items-center">
                <h4 className="card-title">Members</h4>
                <div className="clearfix">
                  <div
                    className="d-inline-block m-1"
                    id="employeesTableExcelBTN"
                  ></div>
                  <Link
                    to={"#"}
                    className="btn btn-primary btn-sm m-1"
                    onClick={() => employe.current.showEmployeModal()}
                  >
                    + Add Member
                  </Link>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm m-1"
                    onClick={() => invite.current.showInviteModal()}
                  >
                    + Add Payment
                  </button>
                </div>
              </div>
              <div className="card-header d-block pb-2">
                <form className="row align-items-end">
                  <div className="col-xxl-2 col-xl-3 col-sm-6 col-lg-4 mb-3">
                    <label className="form-label">Search</label>
                    <input
                      type="text"
                      className="form-control"
                      id="searchFilter"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="col-xxl-2 col-xl-3 col-sm-6 col-lg-4 mb-3">
                    <label className="form-label">Status</label>
                    <select
                      id="statusFilter"
                      className="selectpicker form-select"
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                    >
                      <option value="">All</option>
                      <option value="Active">Active</option>
                      <option value="Expired">Expired</option>
                    </select>
                  </div>
                  <div className="col-xxl-2 col-xl-3 col-sm-6 col-lg-4 mb-3">
                    <label className="form-label">Sport</label>
                    <select
                      id="genderFilter"
                      className="selectpicker form-select"
                      value={selectedSport}
                      onChange={(e) => setSelectedSport(e.target.value)}
                    >
                      <option value="">All</option>
                      <option value="Taekwondo">Taekwondo</option>
                      <option value="Taekwondo Kids">Taekwondo Kids</option>
                      <option value="Kickboxing">Kickboxing</option>
                      <option value="Aerobics">Aerobics</option>
                    </select>
                  </div>
                  <div className="col-xxl-2 col-xl-3 col-sm-6 col-lg-4 mb-3">
                    <button
                      id="resetFilter"
                      className="btn btn-danger light ms-2"
                      type="button"
                      onClick={handleResetFilters}
                    >
                      Reset
                    </button>
                  </div>
                </form>
              </div>
              <div className="card-body table-card-body px-0 pt-0 pb-2">
                <div className="table-responsive active-projects style-1 ItemsCheckboxSec shorting">
                  <div
                    id="employee-tbl_wrapper"
                    className="dataTables_wrapper no-footer"
                  >
                    <table
                      id="empoloyees-tblwrapper"
                      className="table ItemsCheckboxSec dataTable no-footer mb-0"
                    >
                      <thead className="table-light">
                        <tr>
                          <th className="mw-120">#ID</th>
                          <th className="mw-150">Member Name</th>
                          <th className="mw-150">Phone Number</th>
                          <th className="mw-150">Status</th>
                          <th className="mw-150">Payment Date</th>
                          <th className="mw-150">Expiry Date</th>
                          <th className="mw-150">Join Date</th>
                          <th className="mw-150">Weight</th>

                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredMembers.map((member, index) => {
                          const joinDate = member.joinDate
                            ? member.joinDate.split("T")[0]
                            : "-";

                          const lastPayment =
                            member.payments?.length > 0
                              ? member.payments[
                                  member.payments.length - 1
                                ]?.paymentDate?.split("T")[0]
                              : "-";

                          const expiryDate =
                            member.payments?.length > 0
                              ? member.payments[
                                  member.payments.length - 1
                                ]?.expiryDate?.split("T")[0]
                              : "-";
                          return (
                            <tr key={index}>
                              <td>#{index + 1}</td>
                              <td>
                                <div className="d-flex">
                                  {/* <img
                                    src={member.image}
                                    className="avatar avatar-sm me-2"
                                    alt={member.firstName}
                                  /> */}
                                  <div className="clearfix">
                                    <h6 className="mb-0">{`${member.firstName} ${member.lastName}`}</h6>
                                    <small>{member.sport}</small>
                                  </div>
                                </div>
                              </td>
                              <td>{member.phone}</td>
                              <td>
                                <span
                                  className={`badge light border-0 ${
                                    member.status == "Active"
                                      ? "badge-success"
                                      : "badge-danger"
                                  }`}
                                >
                                  {member.status}
                                </span>
                              </td>
                              <td>{lastPayment}</td>
                              <td>{expiryDate}</td>

                              <td>{joinDate}</td>
                              <td>{member.weight}Kg</td>

                              <td>
                                <div className="d-flex gap-1 justify-content-end">
                                  <div className="btn btn-square btn-sm btn-primary tp-btn-light">
                                    <i className="fi fi-rr-eye fs-5" />
                                  </div>
                                  <div className="btn btn-square btn-sm btn-danger tp-btn-light">
                                    <i className="fi fi-rr-trash fs-5" />
                                  </div>
                                  <Dropdown>
                                    <Dropdown.Toggle
                                      className="btn btn-square btn-sm btn-secondary tp-btn-light i-false"
                                      type="button"
                                    >
                                      <i className="fi fi-rr-menu-dots fs-5" />
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu
                                      className="dropdown-menu-end"
                                      align="end"
                                    >
                                      <Dropdown.Item to="#">
                                        Completed
                                      </Dropdown.Item>
                                      <Dropdown.Item to="#">
                                        Processing
                                      </Dropdown.Item>
                                      <Dropdown.Item to="#">
                                        On Hold
                                      </Dropdown.Item>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                    <div className="d-sm-flex text-center justify-content-between align-items-center">
                      <div className="dataTables_info pt-3 mb-2 ps-3">
                        Showing {activePag.current * sort + 1} to{" "}
                        {data.length > (activePag.current + 1) * sort
                          ? (activePag.current + 1) * sort
                          : data.length}{" "}
                        of {data.length} entries
                      </div>
                      <div
                        className="dataTables_paginate paging_simple_numbers ps-4 pe-4 pt-2"
                        id="example2_paginate"
                      >
                        <Link
                          className="paginate_button previous disabled"
                          to="/"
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
                              to="/"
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
                          to="/"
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
      <EmployeeOffcanvas
        ref={employe}
        Title="Add Member"
        onMemberAdded={fetchMembers}
      />
      <InviteCustomer
        onPaymentAdded={fetchMembers}
        members={members}
        ref={invite}
        Title="Add Payment"
      />
    </>
  );
};

export default Members;
