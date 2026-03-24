import { Fragment, useState, useEffect } from "react";
import { IMAGES, SVGICON } from "../../constant/theme";
import { Link } from "react-router-dom";
import ProfileProgress from "./Profile/ProfileProgress";
import membersApi from "../../../api/membersApi";

const ProfilePages = [
  { pagename: "Overview", pageurl: "overview" },
  { pagename: "Payments", pageurl: "payments" },
  { pagename: "Notes", pageurl: "notes" },
];
const earningBlog = [
  { icon: SVGICON.DollerSign, title: "Total Earnings", number: "$1,250" },
  { icon: SVGICON.DoubleUser, title: "New Referrals", number: "125" },
  { icon: SVGICON.DealBox, title: "New Deals", number: "25" },
];

const socialIcon = [
  { name: "fa-brands fa-linkedin-in" },
  { name: "fa-brands fa-instagram" },
  { name: "fa-brands fa-facebook-f" },
  { name: "fa-brands fa-telegram" },
  { name: "fa-brands fa-youtube" },
];

function ProfileOverviewCard({ activePage, memberId }) {
  const [member, setMember] = useState([]);

  const getMemberById = async () => {
    const member = await membersApi.getMemberById(memberId);
    setMember(member.data);
  };

  useEffect(() => {
    getMemberById();
  }, []);

  return (
    <Fragment>
      <div className="card-body d-sm-flex">
        {member.imageUrl && (
          <div className="clearfix">
            <div className="d-inline-block position-relative me-sm-4 me-3 mb-3 mb-lg-0">
              <img
                src={member.imageUrl}
                alt="avatar"
                className="avatar avatar-xxl"
              />
              <span className="fa fa-circle border border-3 border-white text-success position-absolute bottom-0 end-0 rounded-circle"></span>
            </div>
          </div>
        )}

        <div className="clearfix d-xl-flex flex-grow-1">
          <div className="clearfix pe-xl-5">
            <h3 className="fw-semibold mb-1">
              {member.firstName + " " + member.lastName}
            </h3>
            <ul className="d-flex flex-wrap align-items-center">
              <li className="me-3 d-inline-flex align-items-center">
                <i className="las la-user me-1"></i> {member.sport}
              </li>
              <li className="me-3 d-inline-flex align-items-center">
                <i className="las la-phone me-1"></i>
                {member.phone}
              </li>
            </ul>
            {/* <div className="d-md-flex d-none flex-wrap">
              {earningBlog.map((data, ind) => (
                <div
                  className="border outline-dashed rounded p-2 d-flex align-items-center me-3 mt-3"
                  key={ind}
                >
                  <div className="avatar avatar-sm avatar-primary">
                    {data.icon}
                  </div>
                  <div className="clearfix ms-2">
                    <h3 className="mb-0 fw-semibold lh-1">{data.number}</h3>
                    <span className="fs-14">{data.title}</span>
                  </div>
                </div>
              ))}
            </div> */}
          </div>
        </div>
      </div>
      <div className="card-footer py-0 d-flex flex-wrap justify-content-between align-items-center mx-sm-4 px-0">
        <ul
          className="nav nav-underline gap-3 nav-scroll nav-scroll-auto-xl px-3 px-sm-0"
          id="tabMyProfileBottom"
        >
          {ProfilePages.map((ele, ind) => (
            <li className="nav-item ms-1" key={ind}>
              <Link
                state={{ payments: member.payments, memberId: memberId }}
                to={`/profile/${ele.pageurl}`}
                className={`nav-link py-3 px-1 border-3 ${activePage === ele.pageurl ? "active" : ""}`}
              >
                {ele.pagename}
              </Link>
            </li>
          ))}
        </ul>
        {/* <ul className="d-md-flex d-none py-2">
          {socialIcon.map((ele, ind) => (
            <li className="px-1" key={ind}>
              <Link className="btn btn-square btn-light btn-sm" to={"#"}>
                <i className={ele.name} />
              </Link>
            </li>
          ))}
        </ul> */}
      </div>
    </Fragment>
  );
}

export default ProfileOverviewCard;
