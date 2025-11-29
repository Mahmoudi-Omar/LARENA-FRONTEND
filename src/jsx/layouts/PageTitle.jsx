import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import DatePicker from "react-datepicker";
import { useState, useContext } from "react";
import { DateRangeContext } from "../../context/DateRangeContext";

const PageTitle = ({ motherMenu, activeMenu }) => {
  let path = window.location.pathname.split("/");

  const { setDateRange } = useContext(DateRangeContext);
  const [range, setRange] = useState([null, null]);
  const [startDate, endDate] = range;

  const handleChange = (update) => {
    setRange(update);
    const [start, end] = update;
    setDateRange({ startDate: start, endDate: end });
  };
  return (
    <>
      <div className="page-title">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to={`/${path[path.length - 1]}`}>{motherMenu}</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {activeMenu}
            </li>
          </ol>
        </nav>
        {/* <div className="form-select-style ms-auto me-3">
          <Form.Select size="sm">
            <option value="1">Monthly</option>
            <option value="2">Per Cycle</option>
          </Form.Select>
        </div> */}
        <div className="clearfix form-select-style">
          <DatePicker
            portalId="root"
            dateFormat="d MMM"
            onChange={handleChange}
            className="form-control custom-datepicker"
            showIcon
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 48 48"
              >
                <mask id="ipSApplication0">
                  <g
                    fill="none"
                    stroke="#fff"
                    strokeLinejoin="round"
                    strokeWidth="4"
                  >
                    <path strokeLinecap="round" d="M40.04 22v20h-32V22" />
                    <path
                      fill="#fff"
                      d="M5.842 13.777C4.312 17.737 7.263 22 11.51 22c3.314 0 6.019-2.686 6.019-6a6 6 0 0 0 6 6h1.018a6 6 0 0 0 6-6c0 3.314 2.706 6 6.02 6c4.248 0 7.201-4.265 5.67-8.228L39.234 6H8.845l-3.003 7.777Z"
                    />
                  </g>
                </mask>
                <path
                  fill="currentColor"
                  d="M0 0h48v48H0z"
                  mask="url(#ipSApplication0)"
                />
              </svg>
            }
            selectsRange
            isClearable
            startDate={startDate}
            endDate={endDate}
            placeholderText="Select date range"
          />
        </div>
      </div>
    </>
  );
};

export default PageTitle;
