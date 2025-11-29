import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { CSVLink } from "react-csv";

const ExpensesTable = ({ expenses }) => {
  return (
    <>
      <div className="card">
        <div className="card-body p-0">
          <div className="card-header border-0">
            <h4 className="card-title">Expenses</h4>
          </div>
          <div className="table-responsive">
            <div
              id="finance-tblwrapper"
              className="dataTables_wrapper no-footer"
            >
              <table
                id="empoloyees-tbl1"
                className="table ItemsCheckboxSec dataTable no-footer mb-0"
              >
                <thead className="table-light">
                  <tr>
                    <th className="mw-150">Title</th>
                    <th className="mw-150">Amount</th>
                    <th className="mw-150">Category</th>
                    <th className="mw-150">Date</th>
                    <th className="mw-150">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <Link>{item.title}</Link>
                      </td>
                      <td>
                        <span>{item.amount} TND</span>
                      </td>
                      <td>
                        <span>{item.category}</span>
                      </td>
                      <td>
                        <span>{item.expenseDate.split("T")[0]}</span>
                      </td>

                      <td>
                        <div className="d-flex gap-1 justify-content-start">
                          <div className="btn btn-square btn-sm btn-danger tp-btn-light">
                            <i className="fi fi-rr-trash fs-5" />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* <div className="d-sm-flex text-center justify-content-between align-items-center">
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
                    to="/finance"
                    onClick={() =>
                      activePag.current > 0 && onClick(activePag.current - 1)
                    }
                  >
                    <i className="fa-solid fa-angle-left" />
                  </Link>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExpensesTable;
