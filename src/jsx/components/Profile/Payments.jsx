import { Fragment } from "react";
import PageTitle from "../../layouts/PageTitle";
import ProfileOverviewCard from "./ProfileOverviewCard";
import { IMAGES } from "../../constant/theme";
import { Link } from "react-router-dom";
import DraggableBlog from "./Profile/DragabbleBlog";
import { useParams, useLocation } from "react-router-dom";

function Payments() {
  const { state } = useLocation();
  return (
    <Fragment>
      <PageTitle activeMenu={"Payments"} motherMenu={"Dashboard"} />
      <div className="container-fluid">
        <div className="card">
          <ProfileOverviewCard
            activePage="payments"
            memberId={state.memberId}
          />
        </div>
        <div className="col-xxl-7 col-xl-12 col-md-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Payments</h4>
            </div>
            <div className="card-body px-0 pt-0">
              <div className="list-group list-group-flush ic-draggable dropzoneContainer">
                <DraggableBlog payments={state.payments} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
}
export default Payments;
