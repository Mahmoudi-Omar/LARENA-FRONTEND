import { useState, useRef, useEffect, useMemo } from "react";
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

import { useNavigate } from "react-router-dom";

const Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSport, setSelectedSport] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [showDraft, setShowDraft] = useState(false);
  const navigate = useNavigate();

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

  const filteredMembers = useMemo(
    () =>
      filterMembers(
        members,
        searchTerm,
        selectedSport,
        selectedStatus,
        showDraft,
      ),
    [members, searchTerm, selectedSport, selectedStatus, showDraft],
  );

  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "ascending",
  });

  const handleSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const sortedMembers = useMemo(() => {
    let sorted = [...filteredMembers];
    if (sortConfig.key) {
      sorted.sort((a, b) => {
        let aValue, bValue;

        const getLastPaymentDate = (m) =>
          m.payments?.length > 0
            ? m.payments[m.payments.length - 1]?.paymentDate
            : null;
        const getExpiryDate = (m) =>
          m.payments?.length > 0
            ? m.payments[m.payments.length - 1]?.expiryDate
            : null;

        if (sortConfig.key === "joinDate") {
          aValue = a.joinDate ? new Date(a.joinDate) : new Date(0);
          bValue = b.joinDate ? new Date(b.joinDate) : new Date(0);
        } else if (sortConfig.key === "paymentDate") {
          aValue = getLastPaymentDate(a)
            ? new Date(getLastPaymentDate(a))
            : new Date(0);
          bValue = getLastPaymentDate(b)
            ? new Date(getLastPaymentDate(b))
            : new Date(0);
        } else if (sortConfig.key === "expiryDate") {
          aValue = getExpiryDate(a) ? new Date(getExpiryDate(a)) : new Date(0);
          bValue = getExpiryDate(b) ? new Date(getExpiryDate(b)) : new Date(0);
        }

        if (aValue < bValue) {
          return sortConfig.direction === "ascending" ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === "ascending" ? 1 : -1;
        }
        return 0;
      });
    }
    return sorted;
  }, [filteredMembers, sortConfig]);

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedSport("");
    setSelectedStatus("");
    setShowDraft(false);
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
                      <option value="In Draft">In Draft</option>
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
                      <option value="Gymnastics">Gymnastics</option>
                      <option value="Grappling">Grappling</option>
                      <option value="Kickboxing">Kickboxing</option>
                      <option value="Aerobics">Aerobics</option>
                    </select>
                  </div>
                  <div className="col-xxl-4 col-xl-3 col-sm-12 col-lg-4 mb-3 d-flex align-items-center">
                    <div className="form-check custom-checkbox mt-4">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="showDraftCheck"
                        checked={showDraft}
                        onChange={(e) => setShowDraft(e.target.checked)}
                      />
                      <label
                        className="form-check-label mb-0"
                        htmlFor="showDraftCheck"
                      >
                        Show In Draft
                      </label>
                    </div>
                    <button
                      id="resetFilter"
                      className="btn btn-danger light ms-3 mt-4"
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
                          <th
                            className="mw-150"
                            onClick={() => handleSort("paymentDate")}
                            style={{ cursor: "pointer" }}
                          >
                            Payment Date{" "}
                            {sortConfig.key === "paymentDate" &&
                              (sortConfig.direction === "ascending"
                                ? "▲"
                                : "▼")}
                          </th>
                          <th
                            className="mw-150"
                            onClick={() => handleSort("expiryDate")}
                            style={{ cursor: "pointer" }}
                          >
                            Expiry Date{" "}
                            {sortConfig.key === "expiryDate" &&
                              (sortConfig.direction === "ascending"
                                ? "▲"
                                : "▼")}
                          </th>
                          <th
                            className="mw-150"
                            onClick={() => handleSort("joinDate")}
                            style={{ cursor: "pointer" }}
                          >
                            Join Date{" "}
                            {sortConfig.key === "joinDate" &&
                              (sortConfig.direction === "ascending"
                                ? "▲"
                                : "▼")}
                          </th>
                          <th className="mw-150">Weight</th>

                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedMembers.map((member, index) => {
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
                                    member.status === "Active"
                                      ? "badge-success"
                                      : member.status === "In Draft"
                                        ? "badge-warning"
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
                                  <div
                                    className="btn btn-square btn-sm btn-primary tp-btn-light"
                                    onClick={() =>
                                      employe.current.showEmployeModal(member)
                                    }
                                  >
                                    <i className="fi fi-rr-edit fs-5" />
                                  </div>
                                  <div className="btn btn-square btn-sm btn-danger tp-btn-light">
                                    <i className="fi fi-rr-trash fs-5" />
                                  </div>
                                  <div
                                    className="btn btn-square btn-sm btn-danger tp-btn-light"
                                    onClick={() =>
                                      navigate(
                                        `/profile/${member.firstName.toLowerCase() + " " + member.lastName.toLowerCase()}`,
                                        {
                                          state: { memberId: member._id },
                                        },
                                      )
                                    }
                                  >
                                    <i className="fi fi-rr-eye fs-5" />
                                  </div>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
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
