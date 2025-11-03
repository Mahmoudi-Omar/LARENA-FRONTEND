import { Fragment } from "react";
import { IMAGES, SVGICON } from "../../../constant/theme";
import { Link } from "react-router-dom";

function CommentCard(){
    return(
        <Fragment>
            <div className="card">
                <div className="card-body pb-2">
                    <div className="clearfix mb-3">
                        <div className="d-flex justify-content-between mb-3">
                            <div className="d-flex align-items-center py-2">
                                <div className="d-inline-block position-relative">
                                    <img src={IMAGES.smallavatar10} alt="avat" className="avatar avatar-sm me-2"/>
                                </div>
                                <div className="clearfix ms-2">
                                    <h6 className="fs-14 mb-0 fw-semibold">Lucas Bennett</h6>
                                    <span className="fs-13">Yestarday at 5:06 PM</span>
                                </div>
                            </div>
                            <div className="clearfix ms-auto">
                                <button type="button" className="btn btn-square btn-light btn-sm"><i className="bi bi-grid"/></button>
                            </div>
                        </div>
                        <div className="clearfix">
                            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                        </div>
                        <div className="clearfix pt-1">
                            <Link to={"#"} className="me-3 text-body">
                                <i className="fa-regular fa-image"></i> 30
                            </Link>
                            <Link to={"#"} className="text-body">
                                <i className="fa-regular fa-heart"></i> 80
                            </Link>
                        </div>
                    </div>
                    <div className="d-flex py-2 position-relative">
                        <div className="d-inline-block position-relative">
                            <img src={IMAGES.smallavatar5} alt="a5" className="avatar avatar-sm me-2"/>
                        </div>
                        <div className="clearfix ms-2">
                            <h6 className="fs-13 mb-1 fw-semibold">Isabella Claire <span className="fs-12 text-muted ms-1 fw-normal">2 Day ago</span></h6>
                            <p className="small mb-0">There are many variations of passages of Lorem Ipsum available.</p>
                        </div>
                        <Link to={"#"} className="position-absolute end-0 top-0">Reply</Link>
                    </div>
                    <div className="d-flex py-2 position-relative">
                        <div className="d-inline-block position-relative">
                            <img src={IMAGES.smallavatar5} alt="a5" className="avatar avatar-sm me-2"/>
                        </div>
                        <div className="clearfix ms-2">
                            <h6 className="fs-13 mb-1 fw-semibold">Mrs. Anderson <span className="fs-12 text-muted ms-1 fw-normal">3 Days ago</span></h6>
                            <p className="small mb-0">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.</p>
                        </div>
                        <Link to={"#"} className="position-absolute end-0 top-0">Reply</Link>
                    </div>
                    <div className="position-relative border-top mt-3">
                        <input type="text" className="form-control border-0 shadow-none ps-0" placeholder="Reply.."/>
                        <div className="d-flex position-absolute end-0 top-50 translate-middle-y">
                            <Link to={"#"} className="btn btn-square btn-sm btn-link">
                                {SVGICON.Navigation}
                            </Link>
                            <Link to={"#"} className="btn btn-square btn-sm btn-link">
                                {SVGICON.Attchement}
                            </Link>
                            <Link to={"#"} className="btn btn-square btn-sm btn-link">
                                {SVGICON.Location}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
export default CommentCard;